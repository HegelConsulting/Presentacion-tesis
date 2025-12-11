import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'presentation-edits';

export interface EditableContent {
  [key: string]: string;
}

export const useEditableContent = () => {
  const [edits, setEdits] = useState<EditableContent>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(edits));
  }, [edits]);

  const getContent = useCallback((id: string, original: string): string => {
    return edits[id] !== undefined ? edits[id] : original;
  }, [edits]);

  const setContent = useCallback((id: string, value: string) => {
    setEdits(prev => ({ ...prev, [id]: value }));
  }, []);

  const resetAll = useCallback(() => {
    setEdits({});
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const hasChanges = Object.keys(edits).length > 0;

  return {
    getContent,
    setContent,
    resetAll,
    hasChanges,
    edits
  };
};










