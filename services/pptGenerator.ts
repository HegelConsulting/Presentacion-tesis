import PptxGenJS from 'pptxgenjs';
import html2canvas from 'html2canvas';

/**
 * Converts a DOM element to a base64 image
 */
const elementToImage = async (element: HTMLElement): Promise<string> => {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    width: 1920,
    height: 1080,
    windowWidth: 1920,
    windowHeight: 1080,
    backgroundColor: '#ffffff',
    onclone: (clonedDoc) => {
      const clonedElement = clonedDoc.querySelector(`[data-slide-index="${element.getAttribute('data-slide-index')}"]`) as HTMLElement;
      if (clonedElement) {
        clonedElement.style.transform = 'none';
      }
    }
  });
  return canvas.toDataURL('image/png', 1.0);
};

/**
 * Generates a PowerPoint presentation from slides
 * @param elementId - ID of the container element with slides
 * @param filename - Output filename (without extension)
 */
export const generatePPT = async (elementId: string, filename: string = 'Thesis_Presentation_DavidSaavedra'): Promise<void> => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id ${elementId} not found`);
    return;
  }

  const slides = element.getElementsByClassName('print-slide');
  const totalSlides = slides.length;

  if (totalSlides === 0) {
    console.error('No slides found');
    return;
  }

  // Create new PowerPoint presentation
  const pptx = new PptxGenJS();
  
  // Set presentation properties for better compatibility
  pptx.author = 'David Ricardo Saavedra Martinez';
  pptx.company = 'Universidad de los Andes';
  pptx.title = 'Interoperable Architecture for Digital Identity Delegation for AI Agents';
  pptx.subject = 'Thesis Presentation';
  
  // Set slide dimensions to 16:9 (10" x 5.625" in inches)
  pptx.defineLayout({ name: 'CUSTOM_16_9', width: 10, height: 5.625 });
  pptx.layout = 'CUSTOM_16_9';

  // Process each slide
  for (let i = 0; i < totalSlides; i++) {
    const slide = slides[i] as HTMLElement;
    
    // Small delay to ensure layout stability
    await new Promise(resolve => setTimeout(resolve, 50));

    try {
      // Convert slide to image
      const imageData = await elementToImage(slide);

      // Add slide to presentation
      const pptSlide = pptx.addSlide();
      
      // Add image to fill the entire slide (16:9 aspect ratio)
      // PowerPoint standard dimensions: 10" x 5.625" (16:9)
      pptSlide.addImage({
        data: imageData,
        x: 0,
        y: 0,
        w: 10,
        h: 5.625,
        sizing: {
          type: 'cover',
          w: 10,
          h: 5.625
        }
      });

    } catch (error) {
      console.error(`Error rendering slide ${i + 1}:`, error);
      // Add empty slide as fallback
      pptx.addSlide();
    }
  }

  // Save the presentation
  await pptx.writeFile({ fileName: `${filename}.pptx` });
};

