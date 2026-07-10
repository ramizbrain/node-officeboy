import fs from 'node:fs/promises';
import path from 'node:path';

/** Hitung ukuran folder (bytes) secara rekursif, pure Node (cross-platform). */
export async function dirSize(dir) {
  let total = 0;
  let entries;
  try {
    entries = await fs.readdir(dir, {withFileTypes: true});
  } catch {
    return null;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) {
      total += (await dirSize(full)) ?? 0;
    } else if (entry.isFile()) {
      try {
        total += (await fs.stat(full)).size;
      } catch {}
    }
  }
  return total;
}

export function formatSize(bytes) {
  if (bytes == null) return '…';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`;
}
