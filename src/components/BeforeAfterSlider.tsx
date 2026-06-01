import { useState, useRef, useEffect } from 'react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Original Glow",
  afterLabel = "Bridal Masterpiece"
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchend', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      id="before-after-slider-container"
      className="relative w-full aspect-[4/5] sm:aspect-square overflow-hidden rounded-2xl border border-stone-800 shadow-2xl select-none"
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
    >
      {/* After image (the beautiful completed bridal look) - Base level */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
        referrerPolicy="no-referrer"
      />
      <div className="absolute bottom-4 right-4 bg-stone-950/80 backdrop-blur-md text-stone-100 text-[10px] tracking-widest font-sans uppercase px-3 py-1.5 rounded-lg border border-stone-800/60 font-medium whitespace-nowrap">
        {afterLabel}
      </div>

      {/* Before image (original look) - Cropped level */}
      <div 
        className="absolute top-0 left-0 h-full overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="absolute top-0 left-0 w-full h-full object-cover max-w-none pointer-events-none"
          style={{ width: containerRef.current?.getBoundingClientRect().width }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-4 left-4 bg-amber-950/85 backdrop-blur-md text-amber-200 text-[10px] tracking-widest font-sans uppercase px-3 py-1.5 rounded-lg border border-amber-900/40 font-medium whitespace-nowrap">
          {beforeLabel}
        </div>
      </div>

      {/* Vertical Slider divider line */}
      <div 
        className="absolute top-0 bottom-0 w-[2px] bg-amber-400 cursor-ew-resize z-15"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Handles */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-stone-900 border-2 border-amber-400 flex items-center justify-between px-1.5 text-amber-300 shadow-xl pointer-events-none">
          <span className="text-xs font-bold">◀</span>
          <span className="text-xs font-bold">▶</span>
        </div>
      </div>

      {/* Instruction indicator */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-stone-900/90 backdrop-blur-md px-3.5 py-1 rounded-full border border-stone-800 shadow-md">
        <span className="text-[9px] font-sans text-stone-300 tracking-widest uppercase font-medium animate-pulse">
          Drag slider to compare
        </span>
      </div>
    </div>
  );
}
