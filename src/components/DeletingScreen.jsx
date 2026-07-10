import React from 'react';
import path from 'node:path';
import {Box, Text} from 'ink';
import Spinner from './Spinner.jsx';

export default function DeletingScreen({current, doneCount, total, rootDir}) {
  return (
    <Box flexDirection="column" padding={1}>
      <Box>
        <Spinner />
        <Text>
          {' '}Menghapus {doneCount + 1}/{total}:{' '}
          <Text color="yellow">{current && path.relative(rootDir, current.modulesPath)}</Text>
        </Text>
      </Box>
    </Box>
  );
}
