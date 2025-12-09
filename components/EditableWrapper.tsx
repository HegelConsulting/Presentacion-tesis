import React, { useState, useEffect, useRef } from 'react';
import { InlineEditor } from './InlineEditor';
import { useEditableContent } from '../hooks/useEditableContent';

interface EditableWrapperProps {
  children: React.ReactNode;
  isEditing: boolean;
  slideIndex: number;
}

export const EditableWrapper: React.FC<EditableWrapperProps> = ({
  children,
  isEditing,
  slideIndex
}) => {
  const [editingElement, setEditingElement] = useState<HTMLElement | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { getContent, setContent } = useEditableContent();

  // Apply saved edits on mount
  useEffect(() => {
    if (!containerRef.current) return;
    
    const applySavedEdits = () => {
      const editableElements = containerRef.current?.querySelectorAll('[data-editable-id]');
      editableElements?.forEach(el => {
        const element = el as HTMLElement;
        const id = element.getAttribute('data-editable-id');
        if (id) {
          const original = element.getAttribute('data-original-text') || '';
          const saved = getContent(id, original);
          if (saved !== original) {
            element.textContent = saved;
          }
        }
      });
    };

    // Wait for children to render, then apply saved edits
    const timeout = setTimeout(applySavedEdits, 100);
    return () => clearTimeout(timeout);
  }, [slideIndex, getContent]);

  useEffect(() => {
    if (!containerRef.current) return;

    const makeEditable = (element: HTMLElement) => {
      // Skip if already has data-editable-id
      if (element.hasAttribute('data-editable-id')) {
        // Update content if it was edited before
        const id = element.getAttribute('data-editable-id');
        if (id) {
          const original = element.getAttribute('data-original-text') || '';
          const saved = getContent(id, original);
          if (saved !== original) {
            element.textContent = saved;
          }
        }
        return;
      }

      // Skip interactive elements
      if (['BUTTON', 'INPUT', 'TEXTAREA', 'A', 'SVG', 'PATH'].includes(element.tagName)) return;
      if (element.closest('button, input, textarea, a, svg')) return;

      // Only make text elements editable (skip if has only child elements with text)
      const textElements = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'SPAN', 'DIV', 'LI', 'TD', 'TH'];
      if (!textElements.includes(element.tagName) && element.children.length > 0) {
        // Check if element has direct text content
        const hasDirectText = Array.from(element.childNodes).some(
          node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
        );
        if (!hasDirectText) return;
      }

      // Skip if element only contains icons or images
      if (element.querySelector('svg, img') && !element.textContent?.trim()) return;

      const id = `slide-${slideIndex}-${element.tagName}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const originalText = element.textContent || '';
      element.setAttribute('data-editable-id', id);
      element.setAttribute('data-original-text', originalText);

      // Load saved content if exists
      const saved = getContent(id, originalText);
      if (saved !== originalText) {
        element.textContent = saved;
      }
    };

    const handleElementClick = (e: MouseEvent) => {
      e.stopPropagation();
      const target = e.currentTarget as HTMLElement;
      const id = target.getAttribute('data-editable-id');
      if (id) {
        setEditingElement(target);
        setEditingId(id);
      }
    };

    const traverse = (node: Node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as HTMLElement;
        makeEditable(element);
        Array.from(element.children).forEach(traverse);
      }
    };

    traverse(containerRef.current);

    // Add click handlers
    const editableElements = containerRef.current.querySelectorAll('[data-editable-id]');
    editableElements.forEach(el => {
      const element = el as HTMLElement;
      if (isEditing) {
        element.style.cursor = 'text';
        element.classList.add('editable-text');
        element.addEventListener('click', handleElementClick);
      } else {
        element.style.cursor = '';
        element.classList.remove('editable-text');
        element.removeEventListener('click', handleElementClick);
      }
    });

    return () => {
      editableElements.forEach(el => {
        const element = el as HTMLElement;
        element.removeEventListener('click', handleElementClick);
      });
    };
  }, [isEditing, slideIndex]);

  const handleSave = (value: string) => {
    if (editingId && editingElement) {
      setContent(editingId, value);
      editingElement.textContent = value;
      editingElement.setAttribute('data-original-text', value);
    }
    setEditingElement(null);
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingElement(null);
    setEditingId(null);
  };

  const getOriginalText = () => {
    if (!editingElement || !editingId) return '';
    const original = editingElement.getAttribute('data-original-text') || '';
    const saved = getContent(editingId, original);
    return saved;
  };

  return (
    <>
      <div ref={containerRef} className={isEditing ? 'editing-mode' : ''}>
        {children}
      </div>
      {editingElement && editingId && (
        <InlineEditor
          initialValue={getOriginalText()}
          onSave={handleSave}
          onCancel={handleCancel}
          element={editingElement}
          multiline={editingElement.tagName === 'P' || editingElement.textContent?.length > 50}
        />
      )}
      <style>{`
        .editing-mode .editable-text:hover {
          background-color: rgba(255, 255, 0, 0.2);
          outline: 2px dashed rgba(255, 200, 0, 0.5);
          outline-offset: 2px;
        }
      `}</style>
    </>
  );
};

