import React from 'react';
import {Box, Text} from 'ink';
import {formatSize} from '../utils/size.js';

export default function DoneScreen({results}) {
  const succeeded = results.filter(r => r.ok);
  const failed = results.filter(r => !r.ok);
  const freed = succeeded.reduce((sum, r) => sum + (r.size ?? 0), 0);

  return (
    <Box flexDirection="column" padding={1}>
      <Text color="green" bold>
        ✔ Selesai! {succeeded.length} node_modules dihapus, {formatSize(freed)} dibebaskan.
      </Text>
      {failed.map(r => (
        <Text key={r.modulesPath} color="red">
          ✖ Gagal: {r.modulesPath} — {r.error}
        </Text>
      ))}
      <Text dimColor>Tekan tombol apa saja untuk keluar.</Text>
    </Box>
  );
}
