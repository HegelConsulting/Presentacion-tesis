import React, { useState, useEffect, useRef } from 'react';
import { X, Check } from 'lucide-react';

interface InlineEditorProps {
  initialValue: string;
  onSave: (value: string) => void;
  onCancel: () => void;
  element: HTMLElement;
  multiline?: boolean;
}

export const InlineEditor: React.FC<InlineEditorProps> = ({
  initialValue,
  onSave,
  onCancel,
  element,
  multiline = false
}) => {
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
      if (inputRef.current instanceof HTMLInputElement || inputRef.current instanceof HTMLTextAreaElement) {
        inputRef.current.select();
      }
    }
  }, []);

  useEffect(() => {
    const rect = element.getBoundingClientRect();
    if (containerRef.current) {
      containerRef.current.style.position = 'fixed';
      containerRef.current.style.left = `${rect.left}px`;
      containerRef.current.style.top = `${rect.top}px`;
      containerRef.current.style.width = `${rect.width}px`;
      containerRef.current.style.minHeight = `${rect.height}px`;
      containerRef.current.style.zIndex = '10000';
    }
  }, [element]);

  const handleSave = () => {
    if (value.trim() !== '') {
      onSave(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !multiline && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      onCancel();
    }
  };

  const InputComponent = multiline ? 'textarea' : 'input';

  return (
    <div
      ref={containerRef}
      className="bg-white border-2 border-blue-500 rounded-lg shadow-2xl p-2"
      onClick={(e) => e.stopPropagation()}
    >
      <InputComponent
        ref={inputRef as any}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-full px-2 py-1 text-inherit font-inherit bg-transparent border-none outline-none resize-none"
        style={{
          fontSize: 'inherit',
          fontFamily: 'inherit',
          fontWeight: 'inherit',
          color: 'inherit',
          lineHeight: 'inherit'
        }}
        rows={multiline ? 3 : undefined}
      />
      <div className="flex gap-2 mt-2 justify-end">
        <button
          onClick={onCancel}
          className="p-1 hover:bg-slate-100 rounded transition-colors"
          title="Cancel (ESC)"
        >
          <X size={16} className="text-slate-600" />
        </button>
        <button
          onClick={handleSave}
          className="p-1 hover:bg-blue-100 rounded transition-colors"
          title="Save (Enter)"
        >
          <Check size={16} className="text-blue-600" />
        </button>
      </div>
    </div>
  );
};










