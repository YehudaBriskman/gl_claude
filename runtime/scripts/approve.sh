#!/bin/bash
# Manually approve a pending pipeline step.
# Run this when the pipeline pauses at a require_manual_confirmation gate.
set -e

RUNTIME_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
STATE_FILE="$RUNTIME_DIR/state/active-run.json"

STATUS=$(jq -r '.status' "$STATE_FILE")
if [ "$STATUS" != "pending_approval" ]; then
  echo "No step is waiting for approval. Current status: $STATUS"
  exit 1
fi

RUN_ID=$(jq -r '.run_id' "$STATE_FILE")
STEP=$(jq -r '.current_step_index' "$STATE_FILE")
NOW=$(date -u +%Y-%m-%dT%H:%M:%SZ)

echo "Approving run $RUN_ID at step $STEP"

jq \
  --arg now "$NOW" \
  '.status = "approved" | .updated_at = $now' \
  "$STATE_FILE" > /tmp/active-run.json && mv /tmp/active-run.json "$STATE_FILE"

echo "Approved. Pipeline will continue from step $STEP."
