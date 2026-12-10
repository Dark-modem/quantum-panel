package panel

import (
	"strings"
	"testing"
)

// Uninstall turns an engine's flag off and then pushes. When the flag was
// already off (an engine installed by an earlier run or by hand) the document
// does not change, so the ordinary push skipped it and the agent never ran the
// pass that deletes the engine. The forced push must not skip.
func TestCompileAndPushAgentForcePublishesUnchangedDoc(t *testing.T) {
	s := engineSyncFixture(t)
	const id = "agt_es"

	if _, err := compileAndPushAgent(s, id); err != nil {
		t.Fatalf("first push: %v", err)
	}
	again, err := compileAndPushAgent(s, id)
	if err != nil {
		t.Fatalf("second push: %v", err)
	}
	if skip, _ := again["skip"].(string); !strings.Contains(skip, "already") {
		t.Fatalf("second push = %v (want the unchanged-document skip)", again)
	}

	forced, err := compileAndPushAgentForce(s, id)
	if err != nil {
		t.Fatalf("forced push: %v", err)
	}
	if skip, _ := forced["skip"].(string); strings.Contains(skip, "already") {
		t.Fatalf("forced push skipped an unchanged document: %v", forced)
	}
}
