'use client';

import React from 'react';
import { Button } from './Button';

export function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('hero')}
          className="text-lg font-semibold text-foreground cursor-pointer hover:opacity-80 transition-opacity"
        >
          ResumeAI
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-12">
          <button
            onClick={() => scrollToSection('analyzer')}
            className="text-sm text-foreground/60 hover:text-foreground transition-colors font-medium"
          >
            Analyzer
          </button>
          <button
            onClick={() => scrollToSection('generator')}
            className="text-sm text-foreground/60 hover:text-foreground transition-colors font-medium"
          >
            Generator
          </button>
        </div>

        {/* CTA Button */}
        <Button
          size="sm"
          onClick={() => scrollToSection('analyzer')}
          className="text-xs md:text-sm px-5"
        >
          Get Started
        </Button>
      </div>
    </nav>
  );
}
