import React from 'react';
import {Box, Text} from 'ink';
import {formatSize} from '../utils/size.js';

export default function StatusBar({selectedCount, selectedSize}) {
  return (
    <Box marginTop={1} flexDirection="column">
      {selectedCount > 0 && (
        <Text color="green">
          {selectedCount} dipilih ({formatSize(selectedSize)})
        </Text>
      )}
      <Text dimColor>↑/↓ navigasi · spasi pilih · a pilih semua · Enter hapus · q keluar</Text>
    </Box>
  );
}
