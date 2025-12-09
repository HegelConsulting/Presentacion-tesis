import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { generatePDF } from './services/pdfGenerator';
import * as Slides from './components/PresentationSlides';

const slideComponents = [
  Slides.Slide01_Title,
  Slides.Slide02_Background,
  Slides.Slide03_Hook,
  Slides.Slide04_StateArt_Fed,
  Slides.Slide05_StateArt_SSI,
  Slides.Slide06_Problem,
  Slides.Slide07_Solution_Overview,
  Slides.Slide08_Tetrahedron,
  Slides.Slide09_DG_Concept,
  Slides.Slide10_DG_Structure,
  Slides.Slide11_Monotonicity,
  Slides.Slide12_CVC_Concept,
  Slides.Slide13_CVC_Structure,
  Slides.Slide14_TG_Concept,
  Slides.Slide15_TG_Routing,
  Slides.Slide16_Architecture,
  Slides.Slide17_Dependencies,
  Slides.Slide18_Prototype,
  Slides.Slide19_Scenarios,
  Slides.Slide20_MetricsPerf,
  Slides.Slide21_MetricsAnchor,
  Slides.Slide22_FutureWork,
  Slides.Slide23_Conclusion,
  Slides.Slide24_End
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  const nextSlide = () => {
    if (currentSlide < slideComponents.length - 1) setCurrentSlide(c => c + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(c => c - 1);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const handleDownload = async () => {
    setIsGenerating(true);
    await generatePDF('print-root', 'Thesis_Presentation_DavidSaavedra.pdf');
    setIsGenerating(false);
  };

  const CurrentSlideComponent = slideComponents[currentSlide];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 md:p-8">
      {/* Main Display Area */}
      <div className="relative w-full max-w-7xl aspect-video bg-white shadow-2xl overflow-hidden rounded-sm ring-1 ring-slate-700">
        <CurrentSlideComponent />
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center gap-4">
        <button 
          onClick={prevSlide} 
          disabled={currentSlide === 0}
          className="p-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 disabled:opacity-50 transition-colors"
        >
          <ChevronLeft />
        </button>
        
        <span className="text-slate-400 font-mono">
          {currentSlide + 1} / {slideComponents.length}
        </span>

        <button 
          onClick={nextSlide} 
          disabled={currentSlide === slideComponents.length - 1}
          className="p-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 disabled:opacity-50 transition-colors"
        >
          <ChevronRight />
        </button>

        <div className="h-8 w-px bg-slate-700 mx-2"></div>

        <button 
          onClick={handleDownload}
          disabled={isGenerating}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-lg"
        >
          {isGenerating ? (
            <span className="animate-pulse">Generating PDF...</span>
          ) : (
            <>
              <Download size={20} />
              <span>Download PDF</span>
            </>
          )}
        </button>
      </div>

      {/* Hidden Container for PDF Generation */}
      <div id="print-root" className="print-container">
        {slideComponents.map((Slide, index) => (
          <div key={index} className="print-slide relative" data-slide-index={index}>
            <Slide />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;