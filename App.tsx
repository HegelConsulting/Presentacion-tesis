import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Download, FileText, Presentation, Maximize, Minimize, Edit, Save, RotateCcw } from 'lucide-react';
import { exportToPDF, exportToPPT } from './services/exportService';
import { EditableWrapper } from './components/EditableWrapper';
import { useEditableContent } from './hooks/useEditableContent';
import { FocusModal } from './components/FocusModal';
import * as Slides from './components/PresentationSlides';

const slideComponents = [
  Slides.Slide01_Title,
  Slides.Slide02_Background,
  Slides.Slide03_Hook,
  Slides.Slide04_StateArt_Fed,
  Slides.Slide05_StateArt_SSI,
  Slides.Slide05_5_PrivacySecurity,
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
  Slides.Slide17_5_VerificationPipeline_Part1,
  Slides.Slide17_6_VerificationPipeline_Part2,
  Slides.Slide18_Prototype,
  Slides.Slide18_5_VRO,
  Slides.Slide19_Scenarios,
  Slides.Slide20_MetricsPerf,
  Slides.Slide20_5_InvariantValidation,
  Slides.Slide21_MetricsAnchor,
  Slides.Slide21_5_Limitations_Part1,
  Slides.Slide21_6_DesignTradeoffs,
  Slides.Slide22_FutureWork,
  Slides.Slide22_5_TheoreticalContributions,
  Slides.Slide23_Conclusion,
  Slides.Slide24_End,
  Slides.Slide25_QA_ArchitecturalPivot,
  Slides.Slide26_QA_RootOfTrust,
  Slides.Slide27_QA_UnknownStatus,
  Slides.Slide28_QA_DGvsOAuth,
  Slides.Slide29_QA_WalletRole,
  Slides.Slide30_QA_EconomicModel,
  Slides.Slide31_QA_ScopeFormalization,
  Slides.Slide32_QA_SuperAppIntegration,
  Slides.Slide33_QA_ProofOfPossession,
  Slides.Slide34_QA_ProductionGaps
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isGeneratingPPT, setIsGeneratingPPT] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [focusedElement, setFocusedElement] = useState<HTMLElement | null>(null);
  const [slideInputValue, setSlideInputValue] = useState('');
  const [showSlideInput, setShowSlideInput] = useState(false);
  const focusedElementRef = useRef<HTMLElement | null>(null);
  const slideContainerRef = useRef<HTMLDivElement>(null);
  const slideInputRef = useRef<HTMLInputElement>(null);
  const { hasChanges, resetAll } = useEditableContent();

  const handleSlideChange = (newSlide: number) => {
    if (isTransitioning) return;
    const validSlide = Math.max(0, Math.min(newSlide, slideComponents.length - 1));
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(validSlide);
      setIsTransitioning(false);
    }, 200);
  };

  const handleSlideInputSubmit = () => {
    const slideNumber = parseInt(slideInputValue);
    if (!isNaN(slideNumber) && slideNumber >= 1 && slideNumber <= slideComponents.length) {
      handleSlideChange(slideNumber - 1);
      setSlideInputValue('');
      setShowSlideInput(false);
    }
  };

  const handleSlideInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSlideInputSubmit();
    } else if (e.key === 'Escape') {
      setShowSlideInput(false);
      setSlideInputValue('');
    }
  };

  const nextSlide = () => {
    if (currentSlide < slideComponents.length - 1) {
      handleSlideChange(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      handleSlideChange(currentSlide - 1);
    }
  };

  // Update input value when slide changes
  useEffect(() => {
    if (!showSlideInput) {
      setSlideInputValue('');
    }
  }, [currentSlide, showSlideInput]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't handle keys if modal is open or input is focused
      if (focusedElement) {
        if (e.key === 'Escape') {
          closeFocusModal();
        }
        return;
      }

      // If input is showing, only handle Enter/Escape
      if (showSlideInput) {
        if (e.key === 'Escape') {
          setShowSlideInput(false);
          setSlideInputValue('');
        }
        return;
      }
      
      // 'G' key to open slide selector
      if ((e.key === 'g' || e.key === 'G') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setShowSlideInput(true);
        setSlideInputValue(String(currentSlide + 1));
        setTimeout(() => slideInputRef.current?.focus(), 100);
        return;
      }
      
      if (e.key === 'ArrowRight' || e.key === ' ') {
        if (currentSlide < slideComponents.length - 1 && !isTransitioning) {
          e.preventDefault();
          nextSlide();
        }
      }
      if (e.key === 'ArrowLeft') {
        if (currentSlide > 0 && !isTransitioning) {
          e.preventDefault();
          prevSlide();
        }
      }
      if (e.key === 'Escape' && isFullscreen) {
        e.preventDefault();
        exitFullscreen();
      }
      if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        if (isFullscreen) {
          exitFullscreen();
        } else {
          enterFullscreen();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, isFullscreen, isTransitioning, focusedElement, showSlideInput, nextSlide, prevSlide]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isNowFullscreen = !!(
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).mozFullScreenElement ||
        (document as any).msFullscreenElement
      );
      
      setIsFullscreen(isNowFullscreen);
      
      // Force dimensions when entering/exiting fullscreen
      if (slideContainerRef.current) {
        // Use requestAnimationFrame to ensure DOM is ready
        requestAnimationFrame(() => {
          if (!slideContainerRef.current) return;
          
          if (isNowFullscreen) {
            // Entering fullscreen - set fullscreen styles
            slideContainerRef.current.style.width = '100vw';
            slideContainerRef.current.style.height = '100vh';
            slideContainerRef.current.style.maxWidth = '100vw';
            slideContainerRef.current.style.maxHeight = '100vh';
            slideContainerRef.current.style.minWidth = '100vw';
            slideContainerRef.current.style.minHeight = '100vh';
          } else {
            // Exiting fullscreen - restore normal styles
            slideContainerRef.current.style.width = '';
            slideContainerRef.current.style.height = '';
            slideContainerRef.current.style.maxWidth = '';
            slideContainerRef.current.style.maxHeight = '';
            slideContainerRef.current.style.minWidth = '';
            slideContainerRef.current.style.minHeight = '';
            slideContainerRef.current.style.transform = '';
            slideContainerRef.current.style.transformOrigin = '';
          }
        });
      }
    };
    
    // Listen to all fullscreen change events
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);
    
    // Initial check
    handleFullscreenChange();
    
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  const enterFullscreen = async () => {
    if (slideContainerRef.current) {
      try {
        if (slideContainerRef.current.requestFullscreen) {
          await slideContainerRef.current.requestFullscreen();
        } else if ((slideContainerRef.current as any).webkitRequestFullscreen) {
          await (slideContainerRef.current as any).webkitRequestFullscreen();
        } else if ((slideContainerRef.current as any).msRequestFullscreen) {
          await (slideContainerRef.current as any).msRequestFullscreen();
        }
      } catch (error) {
        console.error('Error entering fullscreen:', error);
      }
    }
  };

  const exitFullscreen = async () => {
    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        await (document as any).webkitExitFullscreen();
      } else if ((document as any).msExitFullscreen) {
        await (document as any).msExitFullscreen();
      }
    } catch (error) {
      console.error('Error exiting fullscreen:', error);
    }
  };

  const handleExportPDF = async () => {
    setIsGeneratingPDF(true);
    try {
      await exportToPDF('Thesis_Presentation_DavidSaavedra', 'print-root');
    } catch (error) {
      console.error('Error exporting PDF:', error);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleExportPPT = async () => {
    setIsGeneratingPPT(true);
    try {
      await exportToPPT('Thesis_Presentation_DavidSaavedra', 'print-root');
    } catch (error) {
      console.error('Error exporting PPT:', error);
    } finally {
      setIsGeneratingPPT(false);
    }
  };

  const CurrentSlideComponent = slideComponents[currentSlide];

  // Handle double-click to focus components
  useEffect(() => {
    if (!slideContainerRef.current || isEditing) return; // Don't enable focus mode while editing

    const handleDoubleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Skip if clicking on buttons, inputs, or the close button
      if (target.tagName === 'BUTTON' || target.tagName === 'INPUT' || 
          target.closest('button, input, .focus-modal-close')) {
        return;
      }
      
      // Find the closest focusable element (cards, text blocks, etc.)
      let focusable = target.closest('[class*="bg-"][class*="rounded"]:not(button):not(input)');
      
      // If not a card, try other focusable classes
      if (!focusable) {
        focusable = target.closest('.hover-lift, .hover-border, .focusable');
      }
      
      // If still not found, try text elements
      if (!focusable && (target.tagName === 'P' || target.tagName === 'H1' || target.tagName === 'H2' || 
          target.tagName === 'H3' || target.tagName === 'H4' || target.tagName === 'BLOCKQUOTE')) {
        focusable = target;
      }
      
      // If still not found, try parent containers
      if (!focusable) {
        focusable = target.closest('div[class*="bg-"], div[class*="border-"]');
      }
      
      if (focusable && focusable instanceof HTMLElement) {
        // Don't focus if it's too small (like icons or small badges)
        const rect = focusable.getBoundingClientRect();
        if (rect.width < 50 || rect.height < 50) {
          return;
        }
        
        e.preventDefault();
        e.stopPropagation();
        focusedElementRef.current = focusable;
        setFocusedElement(focusable);
      }
    };

    const container = slideContainerRef.current;
    container.addEventListener('dblclick', handleDoubleClick, true); // Use capture phase

    return () => {
      container.removeEventListener('dblclick', handleDoubleClick, true);
    };
  }, [currentSlide, isEditing]);

  const closeFocusModal = () => {
    setFocusedElement(null);
    focusedElementRef.current = null;
  };

  return (
    <div className={isFullscreen ? '' : 'min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 md:p-8'}>
      {/* Main Display Area */}
      <div 
        ref={slideContainerRef}
        className={`relative bg-white overflow-hidden ${
          isFullscreen 
            ? 'w-full h-full rounded-none' 
            : 'rounded-sm ring-1 ring-slate-700'
        }`}
        style={isFullscreen ? { 
          width: '1920px', 
          height: '1080px',
          maxWidth: '100vw',
          maxHeight: '100vh',
          minWidth: '1920px',
          minHeight: '1080px',
          transform: 'scale(min(calc(100vw / 1920), calc(100vh / 1080)))',
          transformOrigin: 'top left',
          position: 'relative'
        } : {
          width: '1920px',
          height: '1080px',
          maxWidth: '100%',
          maxHeight: 'calc(100vh - 4rem)',
          aspectRatio: '16/9',
          transform: 'scale(min(calc((100vw - 2rem) / 1920), calc((100vh - 4rem) / 1080)))',
          transformOrigin: 'top center',
          position: 'relative'
        }}
      >
        <div 
          className={`${isTransitioning ? 'slide-transition-exit-active' : 'slide-transition-enter-active'}`}
          style={{ 
            width: '100%', 
            height: '100%',
            position: 'relative'
          }}
        >
          <EditableWrapper isEditing={isEditing} slideIndex={currentSlide}>
            <CurrentSlideComponent />
          </EditableWrapper>
        </div>

        {/* Editing Mode Indicator */}
        {isEditing && (
          <div className="absolute top-4 left-4 z-50 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
            <Edit size={16} />
            <span className="font-semibold">Modo Edición - Haz clic en cualquier texto para editarlo</span>
          </div>
        )}
        
        {/* Fullscreen Controls Overlay */}
        {isFullscreen && (
          <>
            {/* Top Right Controls */}
            <div className="absolute top-4 right-4 z-50 flex items-center gap-4">
              {showSlideInput ? (
                <div className="flex items-center gap-2 bg-black/70 px-3 py-2 rounded-lg backdrop-blur-sm">
                  <input
                    ref={slideInputRef}
                    type="number"
                    min="1"
                    max={slideComponents.length}
                    value={slideInputValue}
                    onChange={(e) => setSlideInputValue(e.target.value)}
                    onKeyDown={handleSlideInputKeyDown}
                    onBlur={() => {
                      setTimeout(() => {
                        if (!slideInputRef.current?.matches(':focus')) {
                          setShowSlideInput(false);
                          setSlideInputValue('');
                        }
                      }, 200);
                    }}
                    className="w-16 px-2 py-1 bg-white/10 text-white border border-white/20 rounded text-sm font-mono focus:outline-none focus:border-white/40 focus:bg-white/20"
                    placeholder={`1-${slideComponents.length}`}
                    autoFocus
                  />
                  <span className="text-white/60 text-xs font-mono">/ {slideComponents.length}</span>
                  <button
                    onClick={handleSlideInputSubmit}
                    className="p-1 text-white hover:text-blue-400 transition-colors"
                    title="Go to slide (Enter)"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setShowSlideInput(true);
                    setSlideInputValue(String(currentSlide + 1));
                    setTimeout(() => slideInputRef.current?.focus(), 100);
                  }}
                  className="text-white bg-black/50 px-4 py-2 rounded-lg backdrop-blur-sm font-mono text-sm hover:bg-black/70 transition-colors cursor-pointer"
                  title="Click to jump to slide (or press G)"
                >
                  {currentSlide + 1} / {slideComponents.length}
                </button>
              )}
              <button
                onClick={exitFullscreen}
                className="p-3 bg-black/50 hover:bg-black/70 text-white rounded-full backdrop-blur-sm transition-colors"
                title="Exit Fullscreen (ESC)"
              >
                <Minimize size={20} />
              </button>
            </div>
            
            {/* Navigation Arrows - Only show when not transitioning */}
            {!isTransitioning && (
              <>
                <button
                  onClick={prevSlide}
                  disabled={currentSlide === 0}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-4 bg-black/50 hover:bg-black/70 text-white rounded-full backdrop-blur-sm transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                  title="Previous Slide (←)"
                  type="button"
                >
                  <ChevronLeft size={24} />
                </button>
                
                <button
                  onClick={nextSlide}
                  disabled={currentSlide === slideComponents.length - 1}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-4 bg-black/50 hover:bg-black/70 text-white rounded-full backdrop-blur-sm transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                  title="Next Slide (→)"
                  type="button"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
            
            {/* Footer - Only in Fullscreen (not on slide 1) */}
            {currentSlide !== 0 && (
              <div className="absolute bottom-0 left-0 right-0 z-50 px-10 py-4 border-t border-slate-200 bg-white/95 backdrop-blur-sm flex justify-between items-center text-xs text-slate-400 uppercase tracking-widest font-medium">
                <span>Interoperable Architecture for Digital Identity Delegation</span>
                <span>David Ricardo Saavedra Martinez</span>
              </div>
            )}

            {/* Focus Modal - Inside fullscreen container when in fullscreen */}
            {focusedElement && !isTransitioning && (
              <FocusModal
                isOpen={!!focusedElement}
                onClose={closeFocusModal}
                elementRef={focusedElementRef as React.RefObject<HTMLElement>}
              >
                <div dangerouslySetInnerHTML={{ __html: focusedElement.outerHTML }} />
              </FocusModal>
            )}
          </>
        )}
      </div>

      {/* Controls - Only show when not in fullscreen and not transitioning */}
      {!isFullscreen && !isTransitioning && (
        <div className="mt-6 flex items-center gap-4">
          <button 
            onClick={prevSlide} 
            disabled={currentSlide === 0}
            className="p-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 disabled:opacity-50 transition-colors"
            type="button"
          >
            <ChevronLeft />
          </button>
          
          {showSlideInput ? (
            <div className="flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-lg">
              <input
                ref={slideInputRef}
                type="number"
                min="1"
                max={slideComponents.length}
                value={slideInputValue}
                onChange={(e) => setSlideInputValue(e.target.value)}
                onKeyDown={handleSlideInputKeyDown}
                onBlur={() => {
                  setTimeout(() => {
                    if (!slideInputRef.current?.matches(':focus')) {
                      setShowSlideInput(false);
                      setSlideInputValue('');
                    }
                  }, 200);
                }}
                className="w-16 px-2 py-1 bg-slate-700 text-white border border-slate-600 rounded text-sm font-mono focus:outline-none focus:border-slate-500 focus:bg-slate-600"
                placeholder={`1-${slideComponents.length}`}
                autoFocus
              />
              <span className="text-slate-400 text-xs font-mono">/ {slideComponents.length}</span>
              <button
                onClick={handleSlideInputSubmit}
                className="p-1 text-slate-400 hover:text-white transition-colors"
                title="Go to slide (Enter)"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setShowSlideInput(true);
                setSlideInputValue(String(currentSlide + 1));
                setTimeout(() => slideInputRef.current?.focus(), 100);
              }}
              className="text-slate-400 font-mono hover:text-white transition-colors cursor-pointer px-2 py-1 rounded hover:bg-slate-800"
              title="Click to jump to slide (or press G)"
            >
              {currentSlide + 1} / {slideComponents.length}
            </button>
          )}

          <button 
            onClick={nextSlide} 
            disabled={currentSlide === slideComponents.length - 1}
            className="p-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 disabled:opacity-50 transition-colors"
            type="button"
          >
            <ChevronRight />
          </button>

          <div className="h-8 w-px bg-slate-700 mx-2"></div>

          <button
            onClick={enterFullscreen}
            className="p-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 transition-colors"
            title="Enter Fullscreen (F)"
          >
            <Maximize size={20} />
          </button>

          <div className="h-8 w-px bg-slate-700 mx-2"></div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-semibold ${
              isEditing
                ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                : 'bg-slate-800 text-white hover:bg-slate-700'
            }`}
            title="Toggle Edit Mode"
          >
            <Edit size={18} />
            <span>{isEditing ? 'Salir de Edición' : 'Editar'}</span>
          </button>

          {isEditing && (
            <>
              {hasChanges && (
                <button
                  onClick={() => {
                    if (confirm('¿Deseas guardar los cambios? Los cambios se guardan automáticamente.')) {
                      // Changes are already saved in localStorage
                    }
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                  title="Save Changes"
                >
                  <Save size={18} />
                  <span>Guardar</span>
                </button>
              )}
              <button
                onClick={() => {
                  if (confirm('¿Deseas descartar todos los cambios?')) {
                    resetAll();
                    window.location.reload();
                  }
                }}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
                title="Reset All Changes"
              >
                <RotateCcw size={18} />
                <span>Resetear</span>
              </button>
            </>
          )}

          <div className="h-8 w-px bg-slate-700 mx-2"></div>

        <button 
          onClick={handleExportPDF}
          disabled={isGeneratingPDF || isGeneratingPPT}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold shadow-lg"
        >
          {isGeneratingPDF ? (
            <span className="animate-pulse">Generating PDF...</span>
          ) : (
            <>
              <FileText size={20} />
              <span>Export PDF</span>
            </>
          )}
        </button>

        <button 
          onClick={handleExportPPT}
          disabled={isGeneratingPDF || isGeneratingPPT}
          className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold shadow-lg"
        >
          {isGeneratingPPT ? (
            <span className="animate-pulse">Generating PPT...</span>
          ) : (
            <>
              <Presentation size={20} />
              <span>Export PowerPoint</span>
            </>
          )}
        </button>
      </div>
      )}

      {/* Hidden Container for PDF Generation */}
      <div id="print-root" className="print-container">
        {slideComponents.map((Slide, index) => (
          <div key={index} className="print-slide relative" data-slide-index={index}>
            <Slide />
          </div>
        ))}
      </div>

      {/* Focus Modal - Outside fullscreen container when not in fullscreen */}
      {!isFullscreen && focusedElement && !isTransitioning && (
        <FocusModal
          isOpen={!!focusedElement}
          onClose={closeFocusModal}
          elementRef={focusedElementRef as React.RefObject<HTMLElement>}
        >
          <div dangerouslySetInnerHTML={{ __html: focusedElement.outerHTML }} />
        </FocusModal>
      )}
    </div>
  );
}

export default App;