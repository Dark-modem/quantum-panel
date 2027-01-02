package panel

import (
	"bytes"
	"compress/gzip"
	"io"
	"net/http/httptest"
	"strings"
	"testing"
)

// Accept-Encoding negotiation for the only two compressed responses (static
// assets and the index page): q=0 is a refusal, unrelated tokens containing
// the letters "gzip" do not count, and both variants carry Vary.
func TestAcceptsGzipNegotiation(t *testing.T) {
	cases := []struct {
		header string
		want   bool
	}{
		{"", false},
		{"gzip", true},
		{"GZIP", true},
		{"gzip, deflate, br", true},
		{"deflate, br", false},
		{"gzip;q=0", false},
		{"gzip;q=0.0", false},
		{"gzip ; q=0", false},
		{"gzip;q=0, *;q=1", false},
		{"*;q=0.5", true},
		{"*;q=0", false},
		{"xgzip", false},
		{"gzip2", false},
		{"gzip;q=banana", false},
		{"gzip;q=2", false},
		{"identity", false},
		{"gzip;q=0.5", true},
	}
	for _, c := range cases {
		r := httptest.NewRequest("GET", "/", nil)
		if c.header != "" {
			r.Header.Set("Accept-Encoding", c.header)
		}
		if got := acceptsGzip(r); got != c.want {
			t.Errorf("Accept-Encoding %q: acceptsGzip=%v, want %v", c.header, got, c.want)
		}
	}
}

func TestServeAssetCompressionNegotiation(t *testing.T) {
	serve := serveAsset("tokens.css", "text/css; charset=utf-8")

	// Refused gzip: identity body, no Content-Encoding, Vary still set.
	rr := httptest.NewRecorder()
	r := httptest.NewRequest("GET", "/tokens.css", nil)
	r.Header.Set("Accept-Encoding", "gzip;q=0")
	serve(rr, r)
	if enc := rr.Header().Get("Content-Encoding"); enc != "" {
		t.Errorf("gzip;q=0: Content-Encoding=%q, want identity", enc)
	}
	if vary := rr.Header().Get("Vary"); vary != "Accept-Encoding" {
		t.Errorf("gzip;q=0: Vary=%q, want Accept-Encoding", vary)
	}
	if !strings.Contains(rr.Body.String(), "--") {
		t.Error("gzip;q=0: identity CSS body missing")
	}

	// Accepted gzip: encoded body that round-trips to the identity body.
	rr = httptest.NewRecorder()
	r = httptest.NewRequest("GET", "/tokens.css", nil)
	r.Header.Set("Accept-Encoding", "br, gzip")
	serve(rr, r)
	if enc := rr.Header().Get("Content-Encoding"); enc != "gzip" {
		t.Fatalf("gzip: Content-Encoding=%q, want gzip", enc)
	}
	if vary := rr.Header().Get("Vary"); vary != "Accept-Encoding" {
		t.Errorf("gzip: Vary=%q, want Accept-Encoding", vary)
	}
	zr, err := gzip.NewReader(bytes.NewReader(rr.Body.Bytes()))
	if err != nil {
		t.Fatalf("gzip body unreadable: %v", err)
	}
	plain, err := io.ReadAll(zr)
	if err != nil {
		t.Fatalf("gzip body decode: %v", err)
	}
	if !strings.Contains(string(plain), "--") {
		t.Error("gzip body does not decode to the CSS asset")
	}

	// No Accept-Encoding at all: identity, Vary present for caches.
	rr = httptest.NewRecorder()
	serve(rr, httptest.NewRequest("GET", "/tokens.css", nil))
	if enc := rr.Header().Get("Content-Encoding"); enc != "" {
		t.Errorf("no header: Content-Encoding=%q, want identity", enc)
	}
	if vary := rr.Header().Get("Vary"); vary != "Accept-Encoding" {
		t.Errorf("no header: Vary=%q, want Accept-Encoding", vary)
	}
}

func TestServeIndexCompressionNegotiation(t *testing.T) {
	old := cfg
	defer func() { cfg = old }()
	cfg.BasePath = "x"

	rr := httptest.NewRecorder()
	r := httptest.NewRequest("GET", "/x/", nil)
	r.Header.Set("Accept-Encoding", "gzip;q=0")
	serveIndex(rr, r)
	if enc := rr.Header().Get("Content-Encoding"); enc != "" {
		t.Errorf("index gzip;q=0: Content-Encoding=%q, want identity", enc)
	}
	if vary := rr.Header().Get("Vary"); vary != "Accept-Encoding" {
		t.Errorf("index gzip;q=0: Vary=%q, want Accept-Encoding", vary)
	}
	if !strings.Contains(rr.Body.String(), "<html") && !strings.Contains(rr.Body.String(), "<!DOCTYPE") {
		t.Error("index gzip;q=0: identity HTML body missing")
	}

	rr = httptest.NewRecorder()
	r = httptest.NewRequest("GET", "/x/", nil)
	r.Header.Set("Accept-Encoding", "gzip")
	serveIndex(rr, r)
	if enc := rr.Header().Get("Content-Encoding"); enc != "gzip" {
		t.Errorf("index gzip: Content-Encoding=%q, want gzip", enc)
	}
	if vary := rr.Header().Get("Vary"); vary != "Accept-Encoding" {
		t.Errorf("index gzip: Vary=%q, want Accept-Encoding", vary)
	}
}
