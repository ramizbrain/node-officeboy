import fs from 'node:fs/promises';

/**
 * Hapus permanen node_modules dari daftar target, satu per satu.
 * onProgress(index, resultsSoFar) dipanggil sebelum tiap penghapusan.
 * Mengembalikan array hasil: {...target, ok, error?}.
 */
export async function deleteTargets(targets, onProgress) {
  const results = [];
  for (let i = 0; i < targets.length; i++) {
    onProgress?.(i, [...results]);
    try {
      await fs.rm(targets[i].modulesPath, {recursive: true, force: true});
      results.push({...targets[i], ok: true});
    } catch (error) {
      results.push({...targets[i], ok: false, error: String(error.message || error)});
    }
  }
  return results;
}
