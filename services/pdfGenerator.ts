import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDF = async (elementId: string, filename: string) => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id ${elementId} not found`);
    return;
  }

  // The element is already "displayed" via CSS (block) but positioned off-screen (left: -10000px).
  // This allows html2canvas to render it without it being visible to the user.

  const slides = element.getElementsByClassName('print-slide');
  // A4 Landscape roughly matches 16:9 ratio. We use pixels to match the slide definition.
  const pdf = new jsPDF('l', 'px', [1280, 720]);

  const totalSlides = slides.length;

  for (let i = 0; i < totalSlides; i++) {
    const slide = slides[i] as HTMLElement;
    
    // Small delay to ensure layout stability and font rendering
    await new Promise(resolve => setTimeout(resolve, 50));

    try {
      const canvas = await html2canvas(slide, {
        scale: 2, // High resolution capture
        useCORS: true, // Allow cross-origin images
        logging: false,
        width: 1280,
        height: 720,
        windowWidth: 1280,
        windowHeight: 720,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc) => {
            const clonedSlide = clonedDoc.querySelector(`[data-slide-index="${i}"]`) as HTMLElement;
            if (clonedSlide) {
                // Ensure no transforms interfere with capture
                clonedSlide.style.transform = 'none';
            }
        }
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);

      if (i > 0) {
        pdf.addPage([1280, 720], 'l');
      }

      pdf.addImage(imgData, 'JPEG', 0, 0, 1280, 720);
      
    } catch (error) {
      console.error(`Error rendering slide ${i + 1}:`, error);
    }
  }

  pdf.save(filename);
};