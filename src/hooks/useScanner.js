import {useEffect, useState} from 'react';
import {scanNodeModules} from '../utils/scan.js';
import {dirSize} from '../utils/size.js';

/**
 * Scan rootDir untuk project ber-node_modules.
 * Ukuran tiap folder dihitung di background dan di-update saat selesai.
 */
export default function useScanner(rootDir) {
  const [items, setItems] = useState([]); // {project, modulesPath, size}
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    let alive = true;
    setItems([]);
    setScanning(true);

    (async () => {
      await scanNodeModules(rootDir, found => {
        if (!alive) return;
        setItems(prev => [...prev, {...found, size: null}]);
        dirSize(found.modulesPath).then(size => {
          if (!alive) return;
          setItems(prev =>
            prev.map(it => (it.modulesPath === found.modulesPath ? {...it, size} : it)),
          );
        });
      });
      if (alive) setScanning(false);
    })();

    return () => {
      alive = false;
    };
  }, [rootDir]);

  return {items, scanning};
}
