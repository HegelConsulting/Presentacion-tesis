import React, { createContext, useContext, useState, useEffect } from 'react';

interface EditingContextType {
  isEditing: boolean;
  toggleEditing: () => void;
  setEditing: (value: boolean) => void;
  saveChanges: () => void;
  resetChanges: () => void;
  hasChanges: boolean;
}

const EditingContext = createContext<EditingContextType | undefined>(undefined);

export const useEditing = () => {
  const context = useContext(EditingContext);
  if (!context) {
    throw new Error('useEditing must be used within EditingProvider');
  }
  return context;
};

interface EditingProviderProps {
  children: React.ReactNode;
}

export const EditingProvider: React.FC<EditingProviderProps> = ({ children }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Load editing state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('presentation-editing-mode');
    if (saved === 'true') {
      setIsEditing(true);
    }
  }, []);

  // Save editing state to localStorage
  useEffect(() => {
    localStorage.setItem('presentation-editing-mode', isEditing.toString());
  }, [isEditing]);

  const toggleEditing = () => {
    setIsEditing(prev => !prev);
  };

  const setEditing = (value: boolean) => {
    setIsEditing(value);
  };

  const saveChanges = () => {
    // Trigger a custom event that editable components can listen to
    window.dispatchEvent(new CustomEvent('save-edits'));
    setHasChanges(false);
  };

  const resetChanges = () => {
    // Trigger a custom event to reset all edits
    window.dispatchEvent(new CustomEvent('reset-edits'));
    setHasChanges(false);
  };

  // Listen for changes from editable components
  useEffect(() => {
    const handleChange = () => {
      setHasChanges(true);
    };
    window.addEventListener('editable-change', handleChange as EventListener);
    return () => {
      window.removeEventListener('editable-change', handleChange as EventListener);
    };
  }, []);

  return (
    <EditingContext.Provider
      value={{
        isEditing,
        toggleEditing,
        setEditing,
        saveChanges,
        resetChanges,
        hasChanges
      }}
    >
      {children}
    </EditingContext.Provider>
  );
};










