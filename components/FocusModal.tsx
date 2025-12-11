import React, { useEffect, useRef, useCallback, useState } from 'react';
import { X } from 'lucide-react';

interface FocusModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  elementRef: React.RefObject<HTMLElement>;
}

// Animation duration constants (in sync with CSS)
const ANIMATION_DURATION = 300;

export const FocusModal: React.FC<FocusModalProps> = React.memo(({
  isOpen,
  onClose,
  children,
  elementRef
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  const hasCalculatedSizeRef = useRef(false);
  const lastIsOpenRef = useRef(false);

  // Calculate size based on original element - only runs once when modal opens
  useEffect(() => {
    // Only calculate when modal transitions from closed to open
    const justOpened = isOpen && !lastIsOpenRef.current;
    lastIsOpenRef.current = isOpen;

    if (!justOpened || !elementRef.current || !contentRef.current || !modalRef.current) {
      if (!isOpen) {
        hasCalculatedSizeRef.current = false;
      }
      return;
    }

    // Store previous active element for focus restoration
    previousActiveElementRef.current = document.activeElement as HTMLElement;

    // Reset flag when modal opens
    hasCalculatedSizeRef.current = false;

    // Calculate size after a short delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      // Prevent multiple calculations - check flag again
      if (hasCalculatedSizeRef.current) return;
      
      // Double check modal is still open and refs are still valid
      if (!lastIsOpenRef.current) return;
      
      const element = elementRef.current;
      const content = contentRef.current;
      const backdrop = modalRef.current;
      
      if (!element || !content || !backdrop || !document.contains(element)) {
        hasCalculatedSizeRef.current = false;
        return;
      }

      // Mark as calculated to prevent re-runs
      hasCalculatedSizeRef.current = true;

      const rect = element.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      // Validate dimensions
      if (rect.width <= 0 || rect.height <= 0 || !isFinite(rect.width) || !isFinite(rect.height)) {
        return;
      }

      // Calculate available space
      const padding = 40;
      const availableWidth = viewportWidth - padding * 2;
      const availableHeight = viewportHeight - padding * 2;

      // Calculate scale to fit with subtle zoom (1.05x to 1.15x)
      const scaleX = availableWidth / rect.width;
      const scaleY = availableHeight / rect.height;
      const fitScale = Math.min(scaleX, scaleY);
      const zoomScale = Math.min(fitScale, 1.15);
      const finalScale = Math.max(zoomScale, 1.05);

      // Calculate modal size
      const modalWidth = rect.width * finalScale + 16; // 16px padding
      const modalHeight = rect.height * finalScale + 16;

      // Calculate position (center with slight offset towards original position)
      const elementCenterX = rect.left + rect.width / 2;
      const elementCenterY = rect.top + rect.height / 2;
      const viewportCenterX = viewportWidth / 2;
      const viewportCenterY = viewportHeight / 2;

      // Weighted position: 70% original, 30% centered
      const targetX = elementCenterX * 0.7 + viewportCenterX * 0.3;
      const targetY = elementCenterY * 0.7 + viewportCenterY * 0.3;
      
      let offsetX = targetX - viewportCenterX;
      let offsetY = targetY - viewportCenterY;

      // Clamp offsets to keep modal in viewport
      const maxOffsetX = (availableWidth - modalWidth) / 2;
      const maxOffsetY = (availableHeight - modalHeight) / 2;
      offsetX = Math.max(-maxOffsetX, Math.min(maxOffsetX, offsetX));
      offsetY = Math.max(-maxOffsetY, Math.min(maxOffsetY, offsetY));

      // Apply styles
      content.style.width = `${modalWidth}px`;
      content.style.height = `${modalHeight}px`;
      content.style.maxWidth = `${availableWidth}px`;
      content.style.maxHeight = `${availableHeight}px`;
      content.style.transform = `translate(${offsetX}px, ${offsetY}px)`;

      // Set up inner content scaling
      const innerContent = content.querySelector('div:first-child') as HTMLElement;
      if (innerContent) {
        const actualContent = innerContent.firstElementChild as HTMLElement;
        if (actualContent && actualContent !== element) {
          actualContent.style.width = `${rect.width}px`;
          actualContent.style.height = `${rect.height}px`;
          actualContent.style.transform = `scale(${finalScale})`;
          actualContent.style.transformOrigin = 'top left';
          actualContent.style.display = 'block';
          actualContent.style.boxSizing = 'border-box';
          actualContent.style.overflow = 'hidden';
          
          // Set container size to contain scaled content
          innerContent.style.width = `${rect.width * finalScale}px`;
          innerContent.style.height = `${rect.height * finalScale}px`;
          innerContent.style.overflow = 'hidden';
          innerContent.style.position = 'relative';
        }
      }
    }, 100);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [isOpen]); // Removed elementRef to prevent re-runs when timer updates state

  // Handle exit animation and cleanup
  const handleClose = useCallback(() => {
    setIsExiting(true);
    
    setTimeout(() => {
      setIsExiting(false);
      onClose();
      
      // Restore focus to previous element
      if (previousActiveElementRef.current && document.contains(previousActiveElementRef.current)) {
        previousActiveElementRef.current.focus();
      }
    }, ANIMATION_DURATION);
  }, [onClose]);

  // Keyboard and click handlers
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isExiting) {
        e.preventDefault();
        e.stopPropagation();
        handleClose();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && e.target === modalRef.current && !isExiting) {
        e.preventDefault();
        handleClose();
      }
    };

    document.addEventListener('keydown', handleEscape, true);
    document.addEventListener('click', handleClickOutside);
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';

    return () => {
      document.removeEventListener('keydown', handleEscape, true);
      document.removeEventListener('click', handleClickOutside);
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [isOpen, isExiting, handleClose]);

  if (!isOpen && !isExiting) return null;

  return (
    <div
      ref={modalRef}
      className={`focus-modal-backdrop ${isExiting ? 'focus-modal-exiting' : ''}`}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="focus-modal-title"
    >
      <div
        ref={contentRef}
        className={`focus-modal-content ${isExiting ? 'focus-modal-content-exiting' : ''}`}
        onClick={(e) => e.stopPropagation()}
        id="focus-modal-title"
      >
        <div>
          {children}
        </div>
        <button
          onClick={handleClose}
          className="focus-modal-close"
          aria-label="Close focus mode"
          type="button"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
});

FocusModal.displayName = 'FocusModal';
