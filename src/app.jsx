import React, {useEffect, useState} from 'react';
import {Box, Text, useApp, useInput} from 'ink';
import useScanner from './hooks/useScanner.js';
import useSelection from './hooks/useSelection.js';
import {deleteTargets} from './utils/delete.js';
import Header from './components/Header.jsx';
import Spinner from './components/Spinner.jsx';
import ProjectList from './components/ProjectList.jsx';
import StatusBar from './components/StatusBar.jsx';
import ConfirmScreen from './components/ConfirmScreen.jsx';
import DeletingScreen from './components/DeletingScreen.jsx';
import DoneScreen from './components/DoneScreen.jsx';

export default function App({rootDir}) {
  const {exit} = useApp();

  // phase: scanning -> list -> confirm -> deleting -> done
  const [phase, setPhase] = useState('scanning');
  const {items, scanning} = useScanner(rootDir);
  const selection = useSelection(items);
  const [deleteResults, setDeleteResults] = useState([]);
  const [deletingIndex, setDeletingIndex] = useState(0);

  useEffect(() => {
    if (!scanning) setPhase(p => (p === 'scanning' ? 'list' : p));
  }, [scanning]);

  const runDelete = async targets => {
    setPhase('deleting');
    const results = await deleteTargets(targets, (index, resultsSoFar) => {
      setDeletingIndex(index);
      setDeleteResults(resultsSoFar);
    });
    setDeleteResults(results);
    setPhase('done');
  };

  useInput((input, key) => {
    if (input === 'q' || (key.ctrl && input === 'c')) {
      exit();
      return;
    }

    if (phase === 'list' || phase === 'scanning') {
      if (key.upArrow || input === 'k') selection.moveUp();
      if (key.downArrow || input === 'j') selection.moveDown();
      if (input === ' ') selection.toggle();
      if (input === 'a') selection.toggleAll();
      if (key.return && selection.selectedItems.length > 0) setPhase('confirm');
      if (key.escape) exit();
      return;
    }

    if (phase === 'confirm') {
      if (input === 'y' || input === 'Y' || key.return) {
        runDelete(selection.selectedItems);
      } else if (input === 'n' || input === 'N' || key.escape) {
        setPhase('list');
      }
      return;
    }

    if (phase === 'done') {
      exit();
    }
  });

  if (phase === 'confirm') {
    return (
      <ConfirmScreen
        selectedItems={selection.selectedItems}
        selectedSize={selection.selectedSize}
        rootDir={rootDir}
      />
    );
  }

  if (phase === 'deleting') {
    return (
      <DeletingScreen
        current={selection.selectedItems[deletingIndex]}
        doneCount={deleteResults.length}
        total={selection.selectedItems.length}
        rootDir={rootDir}
      />
    );
  }

  if (phase === 'done') {
    return <DoneScreen results={deleteResults} />;
  }

  // scanning / list
  return (
    <Box flexDirection="column" padding={1}>
      <Header rootDir={rootDir} />

      {phase === 'scanning' && (
        <Box marginBottom={1}>
          <Spinner />
          <Text dimColor> Scanning… {items.length} ditemukan</Text>
        </Box>
      )}

      {phase === 'list' && items.length === 0 && (
        <Text color="green">✔ Tidak ada node_modules di sini. Bersih!</Text>
      )}

      {items.length > 0 && (
        <ProjectList
          items={items}
          cursor={selection.cursor}
          selected={selection.selected}
          rootDir={rootDir}
        />
      )}

      <StatusBar
        selectedCount={selection.selectedItems.length}
        selectedSize={selection.selectedSize}
      />
    </Box>
  );
}
