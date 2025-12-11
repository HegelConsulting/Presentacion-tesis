/**
 * Unified Export Service
 * Provides reusable export functionality for PDF and PPT formats
 */

import { generatePDF } from './pdfGenerator';
import { generatePPT } from './pptGenerator';

export type ExportFormat = 'pdf' | 'ppt';

export interface ExportOptions {
  format: ExportFormat;
  filename?: string;
  elementId?: string;
}

const DEFAULT_FILENAME = 'Thesis_Presentation_DavidSaavedra';
const DEFAULT_ELEMENT_ID = 'print-root';

/**
 * Unified export function that handles both PDF and PPT exports
 * @param options - Export configuration
 */
export const exportPresentation = async (options: ExportOptions): Promise<void> => {
  const {
    format,
    filename = DEFAULT_FILENAME,
    elementId = DEFAULT_ELEMENT_ID
  } = options;

  switch (format) {
    case 'pdf':
      await generatePDF(elementId, `${filename}.pdf`);
      break;
    case 'ppt':
      await generatePPT(elementId, filename);
      break;
    default:
      throw new Error(`Unsupported export format: ${format}`);
  }
};

/**
 * Export to PDF
 */
export const exportToPDF = async (
  filename?: string, 
  elementId?: string,
  onProgress?: (current: number, total: number) => void
): Promise<void> => {
  return generatePDF(
    elementId || DEFAULT_ELEMENT_ID, 
    filename ? `${filename}.pdf` : `${DEFAULT_FILENAME}.pdf`,
    onProgress
  );
};

/**
 * Export to PowerPoint
 */
export const exportToPPT = async (filename?: string, elementId?: string): Promise<void> => {
  return exportPresentation({
    format: 'ppt',
    filename,
    elementId
  });
};





