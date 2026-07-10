import React from 'react';
import {render} from 'ink';
import App from './app.jsx';

const rootDir = process.argv[2]
  ? await import('node:path').then(p => p.resolve(process.argv[2]))
  : process.cwd();

render(<App rootDir={rootDir} />);
