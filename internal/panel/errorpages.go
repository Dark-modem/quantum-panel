package panel

// errorPages.go — branded HTML error pages for browser page requests.
//
// The panel is a JSON API with one HTML app, so an error page must never leak
// into an API response: the middleware below replaces the body ONLY when the
// request looks like a browser page navigation (Accept advertises text/html
// AND the path is not an API path). API errors keep their exact JSON bodies
// and status codes. The page itself is fully self-contained (inline CSS, no
// external assets, no request details) so it renders under any base path and
// leaks nothing about the server.

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"net/http"
	"strings"
)

// errorPageCopy is the Persian title + one-sentence explanation for each
// handled status. Codes missing here fall through to the generic page.
var errorPageCopy = map[int][2]string{
	http.StatusBadRequest:            {"درخواست نامعتبر", "درخواستی که فرستاده شد شکل درستی نداشت؛ صفحه را دوباره بارگذاری کنید."},
	http.StatusUnauthorized:          {"ورود لازم است", "برای دیدن این صفحه باید اول وارد حساب خود شوید."},
	http.StatusForbidden:             {"دسترسی مجاز نیست", "اجازه‌ی دیدن این صفحه را ندارید؛ با مدیر سرور تماس بگیرید."},
	http.StatusNotFound:              {"صفحه پیدا نشد", "آدرسی که باز کردید وجود ندارد یا جابه‌جا شده است."},
	http.StatusMethodNotAllowed:      {"روش درخواست پشتیبانی نمی‌شود", "این آدرس با این روش (GET/POST/…) پاسخ نمی‌دهد."},
	http.StatusRequestTimeout:        {"زمان درخواست به پایان رسید", "سرور دیر پاسخ داد؛ صفحه را دوباره بارگذاری کنید."},
	http.StatusConflict:              {"تضاد در انجام درخواست", "درخواست با وضعیت فعلی سرور سازگار نیست؛ صفحه را تازه کنید و دوباره تلاش کنید."},
	http.StatusRequestEntityTooLarge: {"حجم درخواست بیش از حد مجاز است", "داده‌ای که فرستادید بزرگ‌تر از حد مجاز است."},
	http.StatusUnprocessableEntity:   {"امکان پردازش درخواست نیست", "محتوای درخواست درست خوانده شد ولی قابل انجام نبود."},
	http.StatusTooManyRequests:       {"تعداد درخواست‌ها بیش از حد مجاز است", "چند لحظه صبر کنید و بعد دوباره تلاش کنید."},
	http.StatusInternalServerError:   {"خطای داخلی سرور", "مشکلی در سرور پیش آمد؛ این خطا ثبت شد و چند لحظه بعد دوباره تلاش کنید."},
	http.StatusBadGateway:            {"سرویس در دسترس نیست", "سرویس در دسترس نیست؛ چند لحظه بعد دوباره تلاش کنید."},
	http.StatusServiceUnavailable:    {"سرویس در دسترس نیست", "سرویس در دسترس نیست؛ چند لحظه بعد دوباره تلاش کنید."},
	http.StatusGatewayTimeout:        {"سرویس در دسترس نیست", "سرویس در دسترس نیست؛ چند لحظه بعد دوباره تلاش کنید."},
}

// errorPageRef builds the cosmetic reference ID shown on the page (QR-XXXXXXXX)
// and sent as X-Request-Id. Random per error — enough to correlate a support
// conversation with server logs, meaningless to an attacker.
func errorPageRef() string {
	var b [4]byte
	if _, err := rand.Read(b[:]); err != nil {
		return "QR-00000000"
	}
	return "QR-" + hex.EncodeToString(b[:])
}

// errorPagesWanted reports whether this request is a browser page navigation:
// it advertises text/html in Accept and is not an API path. Anything else
// (curl, the agents' WS, fetch() calls) gets the raw upstream response.
func errorPagesWanted(r *http.Request) bool {
	if r == nil || strings.Contains(r.URL.Path, "/api/") {
		return false
	}
	return strings.Contains(strings.ToLower(r.Header.Get("Accept")), "text/html")
}

// errorPagesMiddleware renders the branded Persian error page for browser
// page requests that end in an error status. Everything else passes through
// byte-for-byte, so API errors always stay JSON.
func errorPagesMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// WebSocket upgrades (agent hub) hijack the connection: never
		// interpose a wrapper between them and the net/http machinery.
		if isWebSocketUpgrade(r) {
			next.ServeHTTP(w, r)
			return
		}
		if strings.Contains(r.URL.Path, "/api/") {
			// The mux answers a wrong method with plain text; API
			// clients always get the JSON error envelope instead,
			// keeping the Allow header the mux computed.
			next.ServeHTTP(&apiMethodWriter{ResponseWriter: w, r: r}, r)
			return
		}
		if !errorPagesWanted(r) {
			next.ServeHTTP(w, r)
			return
		}
		next.ServeHTTP(&errorPageWriter{ResponseWriter: w}, r)
	})
}

// errorPageWriter intercepts the status and, on a browser-facing error,
// swaps the body for the branded page while keeping the status code.
type errorPageWriter struct {
	http.ResponseWriter
	status  int  // status seen so far (0 = none yet)
	pageOut bool // the error page was written; discard the handler's body
}

func (ew *errorPageWriter) WriteHeader(code int) {
	if ew.status != 0 {
		return // superfluous second WriteHeader: ignore like net/http does
	}
	ew.status = code
	if code >= 400 {
		ew.pageOut = true
		ew.writeErrorPage(code)
		return
	}
	ew.ResponseWriter.WriteHeader(code)
}

func (ew *errorPageWriter) Write(p []byte) (int, error) {
	if ew.status == 0 {
		// Body before an explicit status means the handler already chose to
		// stream (implicit 200): pass through untouched, never intercept.
		ew.status = http.StatusOK
		ew.ResponseWriter.WriteHeader(http.StatusOK)
	}
	if ew.pageOut {
		return len(p), nil // absorb the original error body; the page replaces it
	}
	return ew.ResponseWriter.Write(p)
}

func (ew *errorPageWriter) Flush() {
	if f, ok := ew.ResponseWriter.(http.Flusher); ok {
		f.Flush()
	}
}

// writeErrorPage renders the branded page. Headers still unset: safe to set
// Content-Type before WriteHeader here.
func (ew *errorPageWriter) writeErrorPage(code int) {
	ref := errorPageRef()
	h := ew.Header()
	h.Set("Content-Type", "text/html; charset=utf-8")
	h.Set("X-Content-Type-Options", "nosniff")
	h.Set("X-Request-Id", ref)
	ew.ResponseWriter.WriteHeader(code)
	_, _ = ew.ResponseWriter.Write([]byte(errorPageHTML(code, ref)))
}

// errorPageHTML builds the self-contained Persian error page: dark Quantum
// branding (the panel palette + the mustache mark), dir=rtl, no external
// assets, no request details. Links are built from the configured base path
// so they land on the real pages no matter which path triggered the error.
func errorPageHTML(code int, ref string) string {
	meshHref := "/mesh"
	homeHref := "/"
	if bp := strings.Trim(cfg.BasePath, "/"); bp != "" {
		meshHref = "/" + bp + "/mesh"
		homeHref = "/" + bp + "/"
	}
	copyPair, known := errorPageCopy[code]
	title, expl := copyPair[0], copyPair[1]
	if !known {
		title = "خطا " + fmt.Sprint(code)
		expl = "درخواست انجام نشد. چند لحظه بعد دوباره تلاش کنید."
	}
	loginHref := strings.TrimSuffix(meshHref, "/mesh") + "/api/login"
	logo := `<svg class="logo" width="92" height="92" viewBox="0 0 100 100" fill="none" aria-hidden="true"><rect width="100" height="100" rx="24" fill="#0b0e14" stroke="rgba(60,131,246,0.4)" stroke-width="1.5"/><path d="M50 48 C42 38 26 32 12 42 C4 48 1 56 3 62 C6 60 12 54 20 55 C32 56 42 60 50 52 C58 60 68 56 80 55 C88 54 94 60 97 62 C99 56 96 48 88 42 C74 32 58 38 50 48 Z" fill="#3c83f6"/></svg>`
	return `<!DOCTYPE html>
<html dir="rtl" lang="fa">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>` + title + ` · Quantum</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-text-size-adjust: 100%; }
  body {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: radial-gradient(720px 360px at 50% -60px, rgba(60, 131, 246, 0.14), transparent 70%) #09090b;
    color: #f4f4f5;
    font-family: Vazirmatn, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.7;
    text-align: right;
  }
  .card {
    width: 100%;
    max-width: 480px;
    background: #101114;
    border: 1px solid rgba(60, 131, 246, 0.22);
    border-radius: 18px;
    padding: 36px 32px 30px;
    text-align: center;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
  }
  .logo { width: 92px; height: 92px; border-radius: 24px; margin: 0 auto 20px; display: block; }
  h1 { font-size: 1.375rem; font-weight: 700; margin-bottom: 8px; }
  .code {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: #a1a1aa;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 999px;
    padding: 2px 12px;
    margin-bottom: 16px;
  }
  p.desc { font-size: 0.875rem; color: #a1a1aa; margin-bottom: 24px; }
  .home {
    display: inline-block;
    font-size: 0.875rem;
    font-weight: 600;
    color: #ffffff;
    background: #3c83f6;
    border-radius: 10px;
    padding: 10px 22px;
    text-decoration: none;
    transition: background 0.15s ease;
  }
  .home:hover, .home:focus-visible { background: #5c9bf8; outline: none; }
  .ref { margin-top: 24px; font-size: 0.75rem; color: #8e8e98; direction: ltr; unicode-bidi: embed; }
  .lform { display: none; flex-direction: column; gap: 10px; margin-bottom: 20px; }
  .lform.open { display: flex; }
  .lform input {
    width: 100%;
    font: inherit;
    color: #f4f4f5;
    background: #09090b;
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 10px;
    padding: 10px 12px;
    text-align: right;
  }
  .lform input:focus { outline: 2px solid #3c83f6; outline-offset: 1px; }
  .lerr { font-size: 0.8125rem; color: #f87171; min-height: 1.2em; }
  .alt { display: block; margin-top: 12px; font-size: 0.8125rem; color: #3c83f6; text-decoration: none; }
  .alt:hover { text-decoration: underline; }
  @media (max-width: 480px) {
    body { padding: 16px; align-items: flex-start; }
    .card { padding: 30px 20px 24px; border-radius: 14px; }
    h1 { font-size: 1.1875rem; }
  }
</style>
</head>
<body>
  <main class="card" role="alert">
    ` + logo + `
    <h1>` + title + `</h1>
    <span class="code">` + fmt.Sprint(code) + `</span>
    <p class="desc">` + expl + `</p>` + func() string {
		if code == http.StatusUnauthorized {
			return `<form class="lform open" id="lform">
      <input id="l-user" autocomplete="username" placeholder="نام کاربری">
      <input id="l-pass" type="password" autocomplete="current-password" placeholder="گذرواژه">
      <div class="lerr" id="l-err"></div>
      <button class="home" type="submit">ورود</button>
    </form>
    <a class="alt" href="` + meshHref + `">پنل کوانتوم</a>
    <script>
    document.getElementById('lform').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var u = document.getElementById('l-user').value;
      var p = document.getElementById('l-pass').value;
      fetch('` + loginHref + `', { method: 'POST', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: u, password: p }) })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) {
            if (!r.ok) throw new Error(j.hint || j.error || 'نام کاربری یا گذرواژه نادرست است');
            location.replace('` + meshHref + `');
          });
        })
        .catch(function (e) { document.getElementById('l-err').textContent = e.message; });
    });
    </script>`
		}
		return `<a class="home" href="` + homeHref + `">بازگشت به داشبورد</a>
    <a class="alt" href="` + meshHref + `">پنل کوانتوم</a>`
	}() + `
    <div class="ref">` + ref + `</div>
  </main>
</body>
</html>
`
}

// apiMethodWriter swaps a non-JSON 405 (the mux default) for the
// structured E-METHOD envelope. JSON 405s from handlers pass through.
type apiMethodWriter struct {
	http.ResponseWriter
	r      *http.Request
	status int
	swap   bool
}

func (mw *apiMethodWriter) WriteHeader(code int) {
	if mw.status != 0 {
		return
	}
	mw.status = code
	if code == http.StatusMethodNotAllowed &&
		!strings.Contains(mw.Header().Get("Content-Type"), "application/json") {
		mw.swap = true
		mw.Header().Del("Content-Length")
		uiErrWrite(mw.ResponseWriter, mw.r, "E-METHOD",
			map[string]any{"allow": mw.Header().Get("Allow")}, "")
		return
	}
	mw.ResponseWriter.WriteHeader(code)
}

func (mw *apiMethodWriter) Write(p []byte) (int, error) {
	if mw.status == 0 {
		mw.WriteHeader(http.StatusOK)
	}
	if mw.swap {
		return len(p), nil
	}
	return mw.ResponseWriter.Write(p)
}

func (mw *apiMethodWriter) Flush() {
	if f, ok := mw.ResponseWriter.(http.Flusher); ok {
		f.Flush()
	}
}
