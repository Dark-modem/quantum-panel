package panel

import (
	"encoding/json"
	"log"
	"net/http"
	"strconv"
	"time"
)

func recordBellMessage(item meshAlertHistoryItem) {
	s, err := MeshStore()
	if err == nil {
		var raw []byte
		raw, err = json.Marshal(item)
		if err == nil {
			err = s.AddBellMessage(raw)
		}
	}
	if err != nil {
		log.Printf("[alerts] cannot store notification: %v", err)
	}
}

func pruneBellMessages(now time.Time) {
	s, err := MeshStore()
	if err == nil {
		err = s.PruneBellMessages(now.Unix())
	}
	if err != nil {
		log.Printf("[alerts] cannot expire read notifications: %v", err)
	}
}

func handleBellInbox(w http.ResponseWriter, r *http.Request) {
	var before int64
	if r.URL.Query().Has("before") {
		var err error
		before, err = strconv.ParseInt(r.URL.Query().Get("before"), 10, 64)
		if err != nil || before < 1 {
			writeAPIError(w, r, "E-IN-04", "invalid notification cursor")
			return
		}
	}
	s := meshStoreOr503(w, r)
	if s == nil {
		return
	}
	page, err := s.BellInbox(before, time.Now().Unix())
	if err != nil {
		meshErr(w, r, err)
		return
	}
	writeJSON(w, page)
}

func handleBellAction(w http.ResponseWriter, r *http.Request) {
	id, ok := meshPathID(r)
	if !ok {
		writeAPIError(w, r, "E-IN-04", "invalid notification id")
		return
	}
	s := meshStoreOr503(w, r)
	if s == nil {
		return
	}
	var err error
	if r.Method == http.MethodDelete {
		err = s.DeleteBellMessage(id)
	} else {
		err = s.ReadBellMessage(id, time.Now().Unix())
	}
	if err != nil {
		meshErr(w, r, err)
		return
	}
	LogSecurityAudit("notification_action", cfg.Username, ClientIP(r), r.Method+" id="+strconv.FormatInt(id, 10))
	writeJSON(w, map[string]string{"status": "ok"})
}
