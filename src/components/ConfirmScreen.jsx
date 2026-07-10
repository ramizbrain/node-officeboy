import React from 'react';
import path from 'node:path';
import {Box, Text} from 'ink';
import {formatSize} from '../utils/size.js';

export default function ConfirmScreen({selectedItems, selectedSize, rootDir}) {
  return (
    <Box flexDirection="column" padding={1}>
      <Text color="red" bold>
        ⚠ Hapus permanen {selectedItems.length} folder node_modules ({formatSize(selectedSize)})?
      </Text>
      <Box flexDirection="column" marginTop={1} marginBottom={1}>
        {selectedItems.map(item => (
          <Text key={item.modulesPath} color="yellow">
            • {path.relative(rootDir, item.modulesPath) || item.modulesPath}
          </Text>
        ))}
      </Box>
      <Text>
        Tindakan ini <Text bold color="red">tidak bisa dibatalkan</Text>. Tekan{' '}
        <Text bold color="green">y / Enter</Text> untuk hapus, <Text bold>n / Esc</Text> untuk
        batal.
      </Text>
    </Box>
  );
}
