// Form fallback without Turnstile or extra keys (TASK-078, TASK-079).
// Client side only: it slows casual spam and keeps a local copy of a lead
// when the database insert fails. It is not a substitute for server rules.
const RATE_KEY = 'shafol-form-submits';
const BACKUP_KEY = 'shafol-lead-backup';
const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMITS = 3;

export function formRateLimited(now: number = Date.now()): boolean {
  try {
    const raw = JSON.parse(localStorage.getItem(RATE_KEY) || '[]') as number[];
    const recent = raw.filter((t) => now - t < WINDOW_MS);
    if (recent.length >= MAX_SUBMITS) return true;
    recent.push(now);
    localStorage.setItem(RATE_KEY, JSON.stringify(recent));
    return false;
  } catch {
    return false;
  }
}

export function backupLead(lead: Record<string, string>): void {
  try {
    localStorage.setItem(BACKUP_KEY, JSON.stringify({ ...lead, savedAt: new Date().toISOString() }));
  } catch {
    // Storage full or blocked: WhatsApp fallback still works.
  }
}

export function clearLeadBackup(): void {
  try {
    localStorage.removeItem(BACKUP_KEY);
  } catch {
    // Ignore.
  }
}
