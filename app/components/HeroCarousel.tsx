"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import type { Post } from "../lib/types";

interface HeroCarouselProps {
  items: Post[];
}

export default function HeroCarousel({ items }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying || items.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, items.length]);

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => {
      setIsTransitioning(false);
      setIsAutoPlaying(true);
    }, 600);
  };

  const goToPrevious = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    setIsAutoPlaying(false);
    setTimeout(() => {
      setIsTransitioning(false);
      setIsAutoPlaying(true);
    }, 600);
  };

  const goToNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % items.length);
    setIsAutoPlaying(false);
    setTimeout(() => {
      setIsTransitioning(false);
      setIsAutoPlaying(true);
    }, 600);
  };

  // Touch handlers for mobile swipe with momentum
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchEnd(e.targetTouches[0].clientX);
    setIsAutoPlaying(false);
    setIsTransitioning(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 80; // Increased threshold for better UX
    const velocity = Math.abs(distance) / 50; // Simple velocity calculation
    
    if (Math.abs(distance) > minSwipeDistance || velocity > 2) {
      if (distance > 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }
    
    setTouchStart(0);
    setTouchEnd(0);
  };

  // Mouse drag handlers for desktop with smooth preview
  const handleMouseDown = (e: React.MouseEvent) => {
    // Don't start drag if clicking on buttons
    if ((e.target as HTMLElement).closest('button')) return;
    
    setIsDragging(true);
    setDragStart(e.clientX);
    setIsAutoPlaying(false);
    setIsTransitioning(false);
    e.preventDefault(); // Prevent text selection
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const offset = e.clientX - dragStart;
    // Add resistance - drag becomes harder as you go further
    const resistance = 0.3;
    const maxOffset = window.innerWidth * 0.3; // Max 30% of screen width
    const clampedOffset = Math.max(-maxOffset, Math.min(maxOffset, offset * resistance));
    
    setDragOffset(clampedOffset);
    e.preventDefault();
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    
    const threshold = 80; // Minimum drag distance
    const velocity = Math.abs(dragOffset) / 10; // Velocity based on distance
    
    if (Math.abs(dragOffset) > threshold || velocity > 3) {
      if (dragOffset > 0) {
        goToPrevious();
      } else {
        goToNext();
      }
    }
    
    // Smooth snap back
    setIsDragging(false);
    setDragOffset(0);
    setDragStart(0);
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      // Snap back smoothly if mouse leaves while dragging
      setIsDragging(false);
      setDragOffset(0);
      setDragStart(0);
    }
  };

  // Pause auto-play on hover
  const handleMouseEnter = () => {
    if (!isDragging) {
      setIsAutoPlaying(false);
    }
  };

  if (!items || items.length === 0) {
    // Fallback to default hero if no items
    return (
      <section className="relative w-full">
        {/* Fallback Carousel - Full Width */}
        <div className="relative h-[500px] w-full overflow-hidden bg-linear-to-r from-sky-400/90 via-sky-500/90 to-teal-400/90 sm:h-[600px]">
          {/* Fixed Center Text Overlay */}
          <div className="absolute top-1/2 left-0 right-0 z-30 -translate-y-1/2 px-6 text-center">
            <div className="mb-3 inline-flex items-center rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md shadow-lg">
              <span className="mr-2 h-2 w-2 rounded-full bg-emerald-300 animate-pulse"></span>
              Hành trình khám phá
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-2xl sm:text-4xl md:text-5xl lg:text-6xl">
              Khám Phá Cao Bằng
            </h1>
          </div>
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
            <div className="text-6xl opacity-20">🏞️</div>
          </div>
          {/* Bottom gradient fade */}
          <div className="absolute bottom-0 left-0 right-0 z-10 h-32 bg-linear-to-t from-white via-white/80 to-transparent"></div>
        </div>
      </section>
    );
  }

  const currentItem = items[currentIndex];

  return (
    <section
      className="relative w-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Full Width Carousel */}
      <div
        className="relative h-[500px] w-full overflow-hidden select-none sm:h-[600px]"
        style={{ 
          cursor: isDragging ? 'grabbing' : 'grab',
          userSelect: 'none',
        }}
        ref={carouselRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
          {/* Fixed Center Text Overlay */}
          <div className="absolute top-1/2 left-0 right-0 z-30 -translate-y-1/2 px-4 text-center sm:px-6">
            <div className="mb-4 inline-flex items-center rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md shadow-lg">
              <span className="mr-2 h-2 w-2 rounded-full bg-emerald-300 animate-pulse"></span>
              Hành trình khám phá
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-2xl sm:text-5xl md:text-6xl lg:text-7xl">
              Khám Phá Cao Bằng
            </h1>
          </div>
          {items.map((item, index) => {
            const isCurrent = index === currentIndex;
            const isNext = index === (currentIndex + 1) % items.length;
            const isPrev = index === (currentIndex - 1 + items.length) % items.length;
            
            // Calculate opacity and transform for smooth preview
            let opacity = 0;
            let transform = 'translateX(0)';
            
            if (isCurrent) {
              opacity = isDragging ? Math.max(0.7, 1 - Math.abs(dragOffset) / 400) : 1;
              transform = isDragging ? `translateX(${dragOffset}px)` : 'translateX(0)';
            } else if (isDragging) {
              // Show preview of next/prev slide when dragging
              if (isNext && dragOffset < 0) {
                const previewOpacity = Math.min(0.4, Math.abs(dragOffset) / 400);
                opacity = previewOpacity;
                transform = `translateX(calc(100% + ${dragOffset}px))`;
              } else if (isPrev && dragOffset > 0) {
                const previewOpacity = Math.min(0.4, dragOffset / 400);
                opacity = previewOpacity;
                transform = `translateX(calc(-100% + ${dragOffset}px))`;
              }
            }
            
            return (
              <div
                key={item.id}
                className="absolute inset-0"
                style={{
                  opacity,
                  transform,
                  zIndex: isCurrent ? 10 : isDragging && (isNext || isPrev) ? 5 : 0,
                  transition: isDragging ? 'none' : 'opacity 600ms cubic-bezier(0.4, 0, 0.2, 1), transform 600ms cubic-bezier(0.4, 0, 0.2, 1)',
                  pointerEvents: isCurrent ? 'auto' : 'none',
                }}
              >
              {/* Background Image */}
              {item.image && item.image.trim() !== "" && !item.image.includes("placeholder") ? (
                <div className="relative h-full w-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    priority={index === currentIndex}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1920px"
                    quality={90}
                    unoptimized={item.image.startsWith("http")}
                  />
                  {/* Overlay gradient for better text readability */}
                  <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/60 to-black/70"></div>
                  {/* Additional dark overlay at bottom for text */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/80 to-transparent"></div>
                </div>
              ) : (
                <div className="absolute inset-0 bg-linear-to-r from-sky-400/90 via-sky-500/90 to-teal-400/90">
                  <div className="absolute inset-0 flex items-center justify-center text-9xl opacity-20">
                    🏞️
                  </div>
                </div>
              )}
              </div>
            );
          })}

          {/* Navigation Arrows */}
          {items.length > 1 && !isDragging && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrevious();
                }}
                className="absolute left-2 top-1/2 z-30 -translate-y-1/2 rounded-full bg-transparent p-2 text-white transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50 active:scale-95 md:left-4 md:bg-white/20 md:p-3 md:backdrop-blur-md md:hover:bg-white/30"
                aria-label="Previous slide"
              >
                <svg
                  className="h-6 w-6 md:h-6 md:w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                className="absolute right-2 top-1/2 z-30 -translate-y-1/2 rounded-full bg-transparent p-2 text-white transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50 active:scale-95 md:right-4 md:bg-white/20 md:p-3 md:backdrop-blur-md md:hover:bg-white/30"
                aria-label="Next slide"
              >
                <svg
                  className="h-6 w-6 md:h-6 md:w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}

          {/* Dots Indicator */}
          {items.length > 1 && !isDragging && (
            <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-2">
              {items.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    goToSlide(index);
                  }}
                  className={`h-2.5 rounded-full transition-all shadow-md hover:scale-125 active:scale-100 ${
                    index === currentIndex
                      ? "w-10 bg-sky-500 ring-2 ring-white/50"
                      : "w-2.5 bg-white/80 hover:bg-white hover:ring-2 hover:ring-white/30"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Bottom gradient fade */}
          <div className="absolute bottom-0 left-0 right-0 z-10 h-32 bg-linear-to-t from-white via-white/80 to-transparent"></div>
        </div>
    </section>
  );
}

