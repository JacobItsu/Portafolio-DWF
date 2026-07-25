import { useState, useCallback, useRef } from 'react';
import { toPng, toJpeg } from 'html-to-image';

export function useExport() {
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState(null);
  const ref = useRef(null);

  const exportAsImage = useCallback(async (filename, format = 'png') => {
    if (!ref.current) {
      setError('No element to export');
      return null;
    }

    setExporting(true);
    setError(null);

    try {
      const options = {
        quality: 0.95,
        pixelRatio: 2,
        backgroundColor: null,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left'
        }
      };

      let dataUrl;
      if (format === 'jpeg' || format === 'jpg') {
        dataUrl = await toJpeg(ref.current, options);
      } else {
        dataUrl = await toPng(ref.current, options);
      }

      const link = document.createElement('a');
      link.download = `${filename || 'pokemon-comparison'}.${format === 'jpeg' || format === 'jpg' ? 'jpg' : 'png'}`;
      link.href = dataUrl;
      link.click();

      return dataUrl;
    } catch (err) {
      setError(err.message);
      console.error('Export error:', err);
      return null;
    } finally {
      setExporting(false);
    }
  }, []);

  const exportAsPNG = useCallback(async (filename) => {
    return exportAsImage(filename, 'png');
  }, [exportAsImage]);

  const exportAsJPEG = useCallback(async (filename) => {
    return exportAsImage(filename, 'jpeg');
  }, [exportAsImage]);

  const captureElement = useCallback(async () => {
    if (!ref.current) return null;

    try {
      const dataUrl = await toPng(ref.current, {
        quality: 0.95,
        pixelRatio: 2
      });
      return dataUrl;
    } catch (err) {
      console.error('Capture error:', err);
      return null;
    }
  }, []);

  const setRef = useCallback((node) => {
    ref.current = node;
  }, []);

  return {
    ref,
    exporting,
    error,
    exportAsImage,
    exportAsPNG,
    exportAsJPEG,
    captureElement,
    setRef
  };
}

export default useExport;
