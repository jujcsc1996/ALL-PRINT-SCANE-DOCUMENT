import { SAMPLE_VOTER_RECORD, VoterRecord } from '../types/voter';

const STORAGE_KEY = 'eepic_print_studio_records_v1';

export function loadSavedRecords(): VoterRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = [SAMPLE_VOTER_RECORD];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as VoterRecord[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const initial = [SAMPLE_VOTER_RECORD];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return parsed;
  } catch {
    return [SAMPLE_VOTER_RECORD];
  }
}

export function saveAllRecords(records: VoterRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function upsertVoterRecord(records: VoterRecord[], record: VoterRecord): VoterRecord[] {
  const normalizedEpic = record.epicNo.trim().toUpperCase();
  const updated: VoterRecord = {
    ...record,
    epicNo: normalizedEpic,
    updatedAt: new Date().toISOString(),
  };

  const existingIndex = records.findIndex(
    (item) =>
      item.id === updated.id ||
      (normalizedEpic.length > 0 && item.epicNo.trim().toUpperCase() === normalizedEpic)
  );

  let next: VoterRecord[];
  if (existingIndex >= 0) {
    next = [...records];
    next[existingIndex] = { ...updated, id: records[existingIndex].id };
  } else {
    next = [updated, ...records];
  }

  saveAllRecords(next);
  return next;
}

export function deleteVoterRecord(records: VoterRecord[], id: string): VoterRecord[] {
  const next = records.filter((item) => item.id !== id);
  saveAllRecords(next);
  return next;
}

export function findRecordByEpic(records: VoterRecord[], epicQuery: string): VoterRecord | undefined {
  const normalized = epicQuery.trim().toUpperCase();
  if (!normalized) return undefined;
  return records.find((item) => item.epicNo.trim().toUpperCase() === normalized);
}
