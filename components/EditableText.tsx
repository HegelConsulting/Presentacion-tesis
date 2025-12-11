import React, { useState, useEffect, useRef } from 'react';
import { Edit2 } from 'lucide-react';

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  placeholder?: string;
  isEditing?: boolean;
  multiline?: boolean;
}

export const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  className = '',
  tag = 'p',
  placeholder = 'Click to edit...',
  isEditing = false,
  multiline = false
}) => {
  const [isLocalEditing, setIsLocalEditing] = useState(false);
  const [localValue, setLocalValue] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const editing = isEditing || isLocalEditing;

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      if (inputRef.current instanceof HTMLInputElement || inputRef.current instanceof HTMLTextAreaElement) {
        inputRef.current.select();
      }
    }
  }, [editing]);

  const handleBlur = () => {
    setIsLocalEditing(false);
    if (localValue !== value) {
      onChange(localValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      handleBlur();
    }
    if (e.key === 'Escape') {
      setLocalValue(value);
      setIsLocalEditing(false);
    }
  };

  const handleClick = () => {
    if (isEditing) {
      setIsLocalEditing(true);
    }
  };

  const Tag = tag as keyof JSX.IntrinsicElements;

  if (editing) {
    const InputComponent = multiline ? 'textarea' : 'input';
    return (
      <div className="relative group">
        <InputComponent
          ref={inputRef as any}
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className={`${className} bg-yellow-50 border-2 border-yellow-400 rounded px-2 py-1 outline-none focus:ring-2 focus:ring-yellow-500`}
          placeholder={placeholder}
          rows={multiline ? 3 : undefined}
        />
        <div className="absolute -top-6 left-0 text-xs text-yellow-600 bg-yellow-100 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
          {multiline ? 'Press Escape to cancel, click outside to save' : 'Press Enter to save, Escape to cancel'}
        </div>
      </div>
    );
  }

  return (
    <Tag
      className={`${className} ${isEditing ? 'cursor-text hover:bg-yellow-50 rounded px-1 transition-colors relative group' : ''}`}
      onClick={handleClick}
      contentEditable={false}
    >
      {value || <span className="text-slate-400 italic">{placeholder}</span>}
      {isEditing && (
        <Edit2 
          size={14} 
          className="inline-block ml-2 text-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity" 
        />
      )}
    </Tag>
  );
};










