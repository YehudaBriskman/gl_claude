#!/bin/bash
# Usage: run-pipeline.sh <pipeline-name>
set -e

PIPELINE=$1
RUNTIME_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
STATE_FILE="$RUNTIME_DIR/state/active-run.json"

if [ -z "$PIPELINE" ]; then
  echo "Usage: $0 <pipeline-name>"
  echo "Available pipelines: feature-flow, refactor-flow"
  exit 1
fi

PIPELINE_FILE="$RUNTIME_DIR/pipelines/${PIPELINE}.json"
if [ ! -f "$PIPELINE_FILE" ]; then
  echo "Pipeline not found: $PIPELINE_FILE"
  exit 1
fi

# Block if a run is already active
LOCKED=$(jq -r '.locked' "$STATE_FILE")
if [ "$LOCKED" = "true" ]; then
  echo "A pipeline run is already active. Check $STATE_FILE"
  exit 1
fi

RUN_ID="run-$(date +%Y%m%d-%H%M%S)"
BRANCH="ai-auto/$(echo "$PIPELINE" | tr '/' '-')-$RUN_ID"
NOW=$(date -u +%Y-%m-%dT%H:%M:%SZ)

jq \
  --arg run_id "$RUN_ID" \
  --arg pipeline "$PIPELINE" \
  --arg branch "$BRANCH" \
  --arg now "$NOW" \
  '.run_id = $run_id | .pipeline = $pipeline | .status = "running" | .branch = $branch | .current_step_index = 0 | .artifacts = {} | .started_at = $now | .updated_at = $now | .locked = true' \
  "$STATE_FILE" > /tmp/active-run.json && mv /tmp/active-run.json "$STATE_FILE"

echo "Started pipeline : $PIPELINE"
echo "Run ID           : $RUN_ID"
echo "Branch           : $BRANCH"
