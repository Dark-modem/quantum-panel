package panel

import "errors"

// A managed updater accepts a reviewed selection, never a command or location.
// Non-Linux builds have no managed transport.
type managedPanelRemote interface {
	probe() bool
	queue(releaseChannelSelection) error
}

var (
	managedPanelClient         managedPanelRemote
	errManagedPanelUnavailable = errors.New("managed Panel updater unavailable")
	errManagedPanelUnconfirmed = errors.New("managed Panel apply acknowledgement not confirmed")
	errManagedPanelStale       = errors.New("managed Panel candidate is stale")
	errManagedPanelRefused     = errors.New("managed Panel apply refused")
)
