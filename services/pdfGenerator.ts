import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Quick check for images - non-blocking
 */
const checkImagesLoaded = (element: HTMLElement): Promise<void> => {
  return new Promise((resolve) => {
    const images = element.querySelectorAll('img');
    if (images.length === 0) {
      resolve();
      return;
    }
    
    let loaded = 0;
    let checked = false;
    
    const checkComplete = () => {
      if (checked) return;
      if (loaded === images.length) {
        checked = true;
        resolve();
      }
    };
    
    images.forEach((img) => {
      if (img.complete && img.naturalHeight !== 0) {
        loaded++;
      } else {
        const onLoad = () => {
          loaded++;
          checkComplete();
          img.removeEventListener('load', onLoad);
          img.removeEventListener('error', onError);
        };
        const onError = () => {
          loaded++;
          checkComplete();
          img.removeEventListener('load', onLoad);
          img.removeEventListener('error', onError);
        };
        img.addEventListener('load', onLoad, { once: true });
        img.addEventListener('error', onError, { once: true });
      }
    });
    
    checkComplete();
    
    // Quick timeout - don't wait too long
    setTimeout(() => {
      if (!checked) {
        checked = true;
        resolve();
      }
    }, 500);
  });
};

/**
 * Optimized render wait - minimal delay
 */
const waitForRender = (element: HTMLElement): Promise<void> => {
  return new Promise((resolve) => {
    // Use requestAnimationFrame for better timing
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        // Force reflow
        void element.offsetHeight;
        // Minimal delay for charts/SVGs
        setTimeout(resolve, 100);
      });
    });
  });
};

export const generatePDF = async (
  elementId: string, 
  filename: string,
  onProgress?: (current: number, total: number) => void
): Promise<void> => {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id ${elementId} not found`);
  }

  const slides = element.getElementsByClassName('print-slide');
  const totalSlides = slides.length;

  if (totalSlides === 0) {
    throw new Error('No slides found in print container');
  }

  // Full HD 16:9 ratio (1920x1080)
  const pdf = new jsPDF('l', 'px', [1920, 1080]);

  for (let i = 0; i < totalSlides; i++) {
    const slide = slides[i] as HTMLElement;
    
    // Report progress
    onProgress?.(i + 1, totalSlides);
    
    try {
      // Quick resource check (non-blocking)
      await checkImagesLoaded(slide);
      
      // Minimal render wait
      await waitForRender(slide);

      const canvas = await html2canvas(slide, {
        scale: 1.5, // Reduced from 2 for better performance
        useCORS: true,
        allowTaint: false,
        logging: false,
        width: 1920,
        height: 1080,
        windowWidth: 1920,
        windowHeight: 1080,
        backgroundColor: '#ffffff',
        removeContainer: true, // Remove container for better performance
        imageTimeout: 5000, // Reduced timeout
        onclone: (clonedDoc) => {
          const clonedSlide = clonedDoc.querySelector(`[data-slide-index="${i}"]`) as HTMLElement;
          if (clonedSlide) {
            // Essential fixes only
            clonedSlide.style.transform = 'none';
            clonedSlide.style.position = 'relative';
            
            // Quick backdrop-filter fix
            const backdropElements = clonedSlide.querySelectorAll('[class*="backdrop-blur"]');
            backdropElements.forEach((el) => {
              const htmlEl = el as HTMLElement;
              htmlEl.style.backdropFilter = 'none';
              htmlEl.style.webkitBackdropFilter = 'none';
            });
            
            // Disable animations
            clonedSlide.querySelectorAll('*').forEach((el) => {
              const htmlEl = el as HTMLElement;
              htmlEl.style.animation = 'none';
              htmlEl.style.transition = 'none';
            });
          }
        }
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.92); // Slightly lower quality for smaller file size

      if (i > 0) {
        pdf.addPage([1920, 1080], 'l');
      }

      pdf.addImage(imgData, 'JPEG', 0, 0, 1920, 1080);
      
    } catch (error) {
      console.error(`Error rendering slide ${i + 1}/${totalSlides}:`, error);
      // Continue with next slide instead of adding error page
      if (i > 0) {
        pdf.addPage([1920, 1080], 'l');
      }
      // Add minimal error indicator
      try {
        pdf.setFontSize(16);
        pdf.setTextColor(150, 150, 150);
        pdf.text(`Slide ${i + 1}`, 960, 540, { align: 'center' });
      } catch (e) {
        // Ignore PDF errors
      }
    }
    
    // Small delay between slides to prevent browser freezing
    if (i < totalSlides - 1) {
      await new Promise(resolve => setTimeout(resolve, 50));
    }
  }

  // Final progress
  onProgress?.(totalSlides, totalSlides);
  
  // Save PDF
  pdf.save(filename);
};