import fs from 'node:fs/promises';
import path from 'node:path';
import {MAX_DEPTH, SKIP_DIRS} from '../constants.js';

/**
 * Cari semua folder yang punya node_modules, mulai dari rootDir.
 * Tidak masuk ke dalam node_modules itu sendiri, tapi tetap
 * menelusuri subfolder lain (untuk monorepo / nested project).
 * Memanggil onFound(project) setiap kali ketemu.
 */
export async function scanNodeModules(rootDir, onFound, depth = 0) {
  if (depth > MAX_DEPTH) return;

  let entries;
  try {
    entries = await fs.readdir(rootDir, {withFileTypes: true});
  } catch {
    return; // tidak punya akses, lewati
  }

  const subdirs = [];
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.isSymbolicLink()) continue;
    if (entry.name === 'node_modules') {
      onFound({
        project: rootDir,
        modulesPath: path.join(rootDir, 'node_modules'),
      });
      continue;
    }
    if (entry.name.startsWith('.') || SKIP_DIRS.has(entry.name)) continue;
    subdirs.push(path.join(rootDir, entry.name));
  }

  for (const dir of subdirs) {
    await scanNodeModules(dir, onFound, depth + 1);
  }
}
