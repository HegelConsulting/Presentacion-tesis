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
const BACKDROP_ANIMATION_DURATION = 200;

export const FocusModal: React.FC<FocusModalProps> = ({
  isOpen,
  onClose,
  children,
  elementRef
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const innerContentRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  const resizeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const sizeUpdateTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced resize handler for performance
  const handleResizeDebounced = useCallback(() => {
    if (resizeTimeoutRef.current) {
      clearTimeout(resizeTimeoutRef.current);
    }
    
    resizeTimeoutRef.current = setTimeout(() => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      rafIdRef.current = requestAnimationFrame(() => {
        updateModalSize();
      });
    }, 150); // Debounce resize events
  }, []);

  // Calculate and apply size based on original element
  const updateModalSize = useCallback(() => {
    if (!isOpen || !elementRef.current || !contentRef.current || !modalRef.current) return;

    const element = elementRef.current;
    const backdrop = modalRef.current;
    
    // Validate element still exists in DOM
    if (!document.contains(element)) {
      console.warn('FocusModal: Element no longer exists in DOM');
      return;
    }
    
    // Get the element's bounding rect (this gives us the actual rendered size)
    const rect = element.getBoundingClientRect();
    
    // Validate dimensions
    if (rect.width <= 0 || rect.height <= 0 || !isFinite(rect.width) || !isFinite(rect.height)) {
      console.warn('FocusModal: Invalid element dimensions');
      return;
    }

    // Get backdrop/viewport dimensions
    const backdropRect = backdrop.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Use the larger of backdrop or viewport (for fullscreen cases)
    const availableWidth = Math.max(backdropRect.width || viewportWidth, viewportWidth);
    const availableHeight = Math.max(backdropRect.height || viewportHeight, viewportHeight);

    // Calculate a subtle zoom factor (1.05x to 1.15x max) for emphasis/elevation effect
    // Very subtle to feel like lifting the component, not zooming it
    const padding = 40;
    const maxWidth = Math.max(availableWidth - padding * 2, 200);
    const maxHeight = Math.max(availableHeight - padding * 2, 200);
    
    // Calculate scale needed to fit, but keep zoom very subtle
    const scaleX = maxWidth / rect.width;
    const scaleY = maxHeight / rect.height;
    
    // Use a very subtle zoom (1.05x to 1.15x) for emphasis effect
    const fitScale = Math.min(scaleX, scaleY);
    const zoomScale = Math.min(fitScale, 1.15); // Max 1.15x zoom - very subtle
    const finalScale = Math.max(zoomScale, 1.05); // Min 1.05x zoom - barely noticeable
    
    // Ensure scale is finite and valid
    if (!isFinite(finalScale) || finalScale <= 0) {
      console.warn('FocusModal: Invalid scale calculation');
      return;
    }

    // Set the modal size based on original element size with subtle zoom
    // Minimal padding for a tighter, more focused feel
    const paddingTotal = 16; // 0.5rem on each side = 16px total
    // The modal needs to be large enough to contain the scaled content
    // Content will be rect.width/height * finalScale, so modal needs to accommodate that
    const modalWidth = (rect.width * finalScale) + paddingTotal;
    const modalHeight = (rect.height * finalScale) + paddingTotal;

    // Position modal near the original element position for natural feel
    // Calculate position to keep it close to original location
    const elementCenterX = rect.left + rect.width / 2;
    const elementCenterY = rect.top + rect.height / 2;
    const viewportCenterX = viewportWidth / 2;
    const viewportCenterY = viewportHeight / 2;
    
    // Use a weighted position: 70% original position, 30% centered
    // This keeps it near the original but slightly more centered
    const targetX = elementCenterX * 0.7 + viewportCenterX * 0.3;
    const targetY = elementCenterY * 0.7 + viewportCenterY * 0.3;
    
    // Calculate offset from center
    let offsetX = targetX - viewportCenterX;
    let offsetY = targetY - viewportCenterY;
    
    // Clamp offsets to ensure modal stays within viewport bounds
    const maxOffsetX = (availableWidth - modalWidth) / 2;
    const maxOffsetY = (availableHeight - modalHeight) / 2;
    offsetX = Math.max(-maxOffsetX, Math.min(maxOffsetX, offsetX));
    offsetY = Math.max(-maxOffsetY, Math.min(maxOffsetY, offsetY));

    if (!contentRef.current) return;

    // Apply styles with smooth transition
    contentRef.current.style.width = `${modalWidth}px`;
    contentRef.current.style.height = `${modalHeight}px`;
    contentRef.current.style.maxWidth = `${maxWidth + paddingTotal}px`;
    contentRef.current.style.maxHeight = `${maxHeight + paddingTotal}px`;
    contentRef.current.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    
    // Set up inner content container - ensure it properly contains scaled content
    const innerContent = innerContentRef.current || contentRef.current.querySelector('div:first-child');
    if (innerContent && innerContent instanceof HTMLElement) {
      // Calculate the size needed to contain the scaled content
      // When content is scaled by finalScale, its visual size becomes rect.width * finalScale
      // The container must be at least this size to contain it
      const scaledWidth = rect.width * finalScale;
      const scaledHeight = rect.height * finalScale;
      
      // Set container to exactly the scaled size to prevent overflow
      innerContent.style.width = `${scaledWidth}px`;
      innerContent.style.height = `${scaledHeight}px`;
      innerContent.style.overflow = 'hidden';
      innerContent.style.position = 'relative';
      innerContent.style.display = 'block';
      innerContent.style.maxWidth = '100%';
      innerContent.style.maxHeight = '100%';
      innerContent.style.boxSizing = 'border-box';
      
      // Find the actual rendered content (the div created by dangerouslySetInnerHTML)
      const actualContent = innerContent.firstElementChild as HTMLElement;
      if (actualContent) {
        // Set the content to its original size
        actualContent.style.width = `${rect.width}px`;
        actualContent.style.height = `${rect.height}px`;
        // Apply scale transform - this will make it visually larger
        // The container is sized to contain this scaled visual size
        actualContent.style.transform = `scale(${finalScale})`;
        actualContent.style.transformOrigin = 'top left';
        actualContent.style.display = 'block';
        actualContent.style.boxSizing = 'border-box';
        // Ensure no overflow from the scaled content
        actualContent.style.overflow = 'hidden';
      }
    }
  }, [isOpen, elementRef]);

  // Handle size calculation with proper timing
  useEffect(() => {
    if (!isOpen || !elementRef.current || !contentRef.current || !modalRef.current) return;

    // Store previous active element for focus restoration
    previousActiveElementRef.current = document.activeElement as HTMLElement;

    // Wait for DOM to be ready and animation to complete
    const initializeSize = () => {
      // Small delay to ensure CSS animation has started
      sizeUpdateTimeoutRef.current = setTimeout(() => {
        // Use requestAnimationFrame for smooth updates
        rafIdRef.current = requestAnimationFrame(() => {
          updateModalSize();
        });
      }, 50);
    };

    initializeSize();

    // Update on resize with debouncing
    window.addEventListener('resize', handleResizeDebounced, { passive: true });
    window.addEventListener('scroll', handleResizeDebounced, { passive: true, capture: true });

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (sizeUpdateTimeoutRef.current !== null) {
        clearTimeout(sizeUpdateTimeoutRef.current);
      }
      if (resizeTimeoutRef.current !== null) {
        clearTimeout(resizeTimeoutRef.current);
      }
      window.removeEventListener('resize', handleResizeDebounced);
      window.removeEventListener('scroll', handleResizeDebounced, { capture: true });
    };
  }, [isOpen, elementRef, updateModalSize, handleResizeDebounced]);

  // Handle exit animation and cleanup
  const handleClose = useCallback(() => {
    setIsExiting(true);
    
    // Wait for exit animation to complete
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
      // Only close if clicking on the backdrop, not the content
      if (modalRef.current && e.target === modalRef.current && !isExiting) {
        e.preventDefault();
        handleClose();
      }
    };

    // Use capture phase for escape key to prevent conflicts
    document.addEventListener('keydown', handleEscape, true);
    document.addEventListener('click', handleClickOutside);
    document.body.style.overflow = 'hidden';
    
    // Prevent body scroll on mobile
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

  // Focus trap for accessibility
  useEffect(() => {
    if (!isOpen || !contentRef.current) return;

    const focusableElements = contentRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstFocusable = focusableElements[0] as HTMLElement;
    const lastFocusable = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable?.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleTabKey);

    // Focus first element when modal opens
    if (firstFocusable) {
      // Small delay to ensure modal is fully rendered
      setTimeout(() => {
        firstFocusable.focus();
      }, 100);
    }

    return () => {
      document.removeEventListener('keydown', handleTabKey);
    };
  }, [isOpen]);

  // Cleanup styles on unmount
  useEffect(() => {
    return () => {
      if (contentRef.current) {
        contentRef.current.style.width = '';
        contentRef.current.style.height = '';
        contentRef.current.style.maxWidth = '';
        contentRef.current.style.maxHeight = '';
        contentRef.current.style.transform = '';
        contentRef.current.style.transition = '';
        
        // Reset inner content styles
        const innerContent = innerContentRef.current || contentRef.current.querySelector('div:first-child');
        if (innerContent && innerContent instanceof HTMLElement) {
          innerContent.style.transform = '';
          innerContent.style.width = '';
          innerContent.style.height = '';
          innerContent.style.transformOrigin = '';
          innerContent.style.overflow = '';
          innerContent.style.position = '';
          innerContent.style.maxWidth = '';
          innerContent.style.maxHeight = '';
          innerContent.style.boxSizing = '';
          
          // Reset actual content styles
          const actualContent = innerContent.firstElementChild as HTMLElement;
          if (actualContent) {
            actualContent.style.transform = '';
            actualContent.style.width = '';
            actualContent.style.height = '';
            actualContent.style.transformOrigin = '';
            actualContent.style.boxSizing = '';
          }
        }
      }
    };
  }, []);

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
        <div ref={innerContentRef}>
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
};
