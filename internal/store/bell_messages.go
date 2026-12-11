package store

import (
	"encoding/json"
	"time"
)

const bellReadLifetime = int64(24 * time.Hour / time.Second)
const bellPageSize = 25

type BellMessage struct {
	ID     int64           `json:"id"`
	ReadAt int64           `json:"read_at,omitempty"`
	Event  json.RawMessage `json:"event"`
}

type BellPage struct {
	Items      []BellMessage `json:"items"`
	Unread     int           `json:"unread"`
	NextBefore int64         `json:"next_before,omitempty"`
}

func (s *Store) AddBellMessage(event json.RawMessage) error {
	_, err := s.db.Exec(`INSERT INTO bell_messages(event) VALUES (?)`, string(event))
	return err
}

// ReadBellMessage is idempotent: a second tab cannot extend the lifetime.
func (s *Store) ReadBellMessage(id, now int64) error {
	_, err := s.db.Exec(`UPDATE bell_messages SET read_at=? WHERE id=? AND read_at IS NULL`, now, id)
	return err
}

func (s *Store) DeleteBellMessage(id int64) error {
	_, err := s.db.Exec(`DELETE FROM bell_messages WHERE id=?`, id)
	return err
}

func (s *Store) PruneBellMessages(now int64) error {
	_, err := s.db.Exec(`DELETE FROM bell_messages WHERE read_at<=?`, now-bellReadLifetime)
	return err
}

// The count and page come from the same snapshot. Even if the process was
// asleep when the 24 hours elapsed, the first read never returns an expired row.
func (s *Store) BellInbox(before, now int64) (BellPage, error) {
	p := BellPage{Items: []BellMessage{}}
	tx, err := s.db.Begin()
	if err != nil {
		return p, err
	}
	defer tx.Rollback()
	if err = tx.QueryRow(`SELECT count(*) FROM bell_messages WHERE read_at IS NULL`).Scan(&p.Unread); err != nil {
		return p, err
	}
	rows, err := tx.Query(`SELECT id, COALESCE(read_at,0), event FROM bell_messages
		WHERE (?=0 OR id<?) AND (read_at IS NULL OR read_at>?) ORDER BY id DESC LIMIT ?`, before, before, now-bellReadLifetime, bellPageSize+1)
	if err != nil {
		return p, err
	}
	defer rows.Close()
	for rows.Next() {
		var m BellMessage
		var raw string
		if err := rows.Scan(&m.ID, &m.ReadAt, &raw); err != nil {
			return p, err
		}
		if len(p.Items) == bellPageSize {
			p.NextBefore = p.Items[len(p.Items)-1].ID
			break
		}
		m.Event = json.RawMessage(raw)
		p.Items = append(p.Items, m)
	}
	if err := rows.Err(); err != nil {
		return p, err
	}
	if err = rows.Close(); err != nil {
		return p, err
	}
	return p, tx.Commit()
}
