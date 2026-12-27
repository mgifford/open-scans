#!/usr/bin/env node
/**
 * Bounded JSONL CLI for the dependency-free user-preference recognizers.
 *
 * Read one JSON object per input line and write one result object per processed
 * line on stdout. Diagnostics do not go to stdout. The script imports the pure
 * recognition module only; it never launches a browser or fetches a resource.
 *
 * Usage:
 *   node scripts/recognize-user-preferences-batch.mjs < requests.jsonl > results.jsonl
 */
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

import {
  USER_PREFERENCE_RECOGNITION_BATCH_SCHEMA_VERSION,
  USER_PREFERENCE_RECOGNITION_VERSION,
  recognizeUserPreferenceRecord
} from "../scanner/user-preference-recognition.mjs";

export const USER_PREFERENCE_BATCH_LIMITS = Object.freeze({
  maxRecords: 500,
  maxLineBytes: 65536,
  maxIdLength: 256
});

function failed(line, id, errors) {
  return {
    schemaVersion: USER_PREFERENCE_RECOGNITION_BATCH_SCHEMA_VERSION,
    recognitionVersion: USER_PREFERENCE_RECOGNITION_VERSION,
    line,
    id: id ?? null,
    ok: false,
    matches: [],
    errors
  };
}

/**
 * Parse and recognize one input line. Returns a bounded JSON result object,
 * including an error result for malformed input rather than throwing.
 */
export function recognizeUserPreferenceBatchLine(rawLine, line = 1) {
  const lineBytes = Buffer.byteLength(String(rawLine), "utf8");
  if (lineBytes > USER_PREFERENCE_BATCH_LIMITS.maxLineBytes) {
    return failed(line, null, [
      `line ${line}: exceeds ${USER_PREFERENCE_BATCH_LIMITS.maxLineBytes} bytes`
    ]);
  }

  let input;
  try {
    input = JSON.parse(String(rawLine));
  } catch {
    return failed(line, null, [`line ${line}: invalid JSON`]);
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return failed(line, null, [`line ${line}: record must be an object`]);
  }

  const { id, ...record } = input;
  const errors = [];
  if (typeof id === "string") {
    if (id.length === 0 || id.length > USER_PREFERENCE_BATCH_LIMITS.maxIdLength) {
      errors.push(`line ${line}: id must be a non-empty string of at most ${USER_PREFERENCE_BATCH_LIMITS.maxIdLength} characters or an integer`);
    }
  } else if (!Number.isInteger(id)) {
    errors.push(`line ${line}: id must be a non-empty string or an integer`);
  }

  const core = recognizeUserPreferenceRecord(record);
  errors.push(...core.errors);
  if (errors.length > 0) return failed(line, typeof id === "string" || Number.isInteger(id) ? id : null, errors);
  return {
    schemaVersion: USER_PREFERENCE_RECOGNITION_BATCH_SCHEMA_VERSION,
    recognitionVersion: USER_PREFERENCE_RECOGNITION_VERSION,
    line,
    id,
    ok: true,
    matches: core.matches,
    errors: []
  };
}

/**
 * Consume input line-by-line. The number of processed records is bounded; the
 * line and per-record content limits live in the pure recognizer.
 */
export async function runUserPreferenceRecognitionBatch(input, output) {
  const reader = createInterface({ input, crlfDelay: Infinity });
  let processed = 0;
  let line = 0;
  let hadError = false;

  for await (const rawLine of reader) {
    line += 1;
    if (String(rawLine).trim() === "") continue;
    processed += 1;
    if (processed > USER_PREFERENCE_BATCH_LIMITS.maxRecords) {
      output.write(`${JSON.stringify(failed(line, null, [`batch exceeds ${USER_PREFERENCE_BATCH_LIMITS.maxRecords} records`]))}\n`);
      hadError = true;
      reader.close();
      break;
    }
    const result = recognizeUserPreferenceBatchLine(rawLine, line);
    if (!result.ok) hadError = true;
    output.write(`${JSON.stringify(result)}\n`);
  }
  return { processed, hadError };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outcome = await runUserPreferenceRecognitionBatch(process.stdin, process.stdout);
  if (outcome.hadError) process.exitCode = 1;
}
