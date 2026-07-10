import React from 'react';
import {Box, Text} from 'ink';

export default function Header({rootDir}) {
  return (
    <Box marginBottom={1}>
      <Text bold color="cyan">🧹 ob — node_modules cleaner</Text>
      <Text dimColor>  ({rootDir})</Text>
    </Box>
  );
}
