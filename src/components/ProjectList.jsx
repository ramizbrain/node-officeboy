import React from 'react';
import path from 'node:path';
import {Box, Text} from 'ink';
import {VISIBLE_ROWS} from '../constants.js';
import {formatSize} from '../utils/size.js';

export default function ProjectList({items, cursor, selected, rootDir}) {
  const offset = Math.max(0, Math.min(cursor - VISIBLE_ROWS + 3, items.length - VISIBLE_ROWS));
  const visible = items.slice(offset, offset + VISIBLE_ROWS);
  const hiddenBelow = items.length - offset - VISIBLE_ROWS;

  return (
    <Box flexDirection="column">
      {offset > 0 && <Text dimColor>  ↑ {offset} lagi…</Text>}
      {visible.map((item, i) => {
        const index = offset + i;
        const isCursor = index === cursor;
        const isSelected = selected.has(item.modulesPath);
        const rel = path.relative(rootDir, item.project) || '.';
        return (
          <Box key={item.modulesPath}>
            <Text color={isCursor ? 'cyan' : undefined} bold={isCursor}>
              {isCursor ? '❯ ' : '  '}
              <Text color={isSelected ? 'green' : 'gray'}>{isSelected ? '◉' : '◯'}</Text> {rel}
            </Text>
            <Text dimColor> ({formatSize(item.size)})</Text>
          </Box>
        );
      })}
      {hiddenBelow > 0 && <Text dimColor>  ↓ {hiddenBelow} lagi…</Text>}
    </Box>
  );
}
