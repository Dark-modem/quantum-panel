//go:build !linux

package panel

import "errors"

// V1 depends on Linux ownership and no-follow descriptor checks. Do not
// silently accept a weaker trust model on a non-production platform.
var releaseChannelTrustedUID uint32

func readReleaseChannelFiles(string) ([]byte, []byte, []byte, error) {
	return nil, nil, nil, errors.New("trusted release channel catalogs require Linux")
}
