'use client';

import React from 'react';
import { Button } from './Button';

export function Hero() {
  const scrollToTool = () => {
    document.getElementById('tool')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-[85vh] flex items-center justify-center relative overflow-hidden px-4 pt-20">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background -z-10" />

      {/* Minimal geometric accent */}
      <div className="absolute inset-0 -z-10 opacity-40">
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute bottom-40 left-1/4 w-96 h-96 bg-secondary/10 rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="max-w-2xl mx-auto text-center">
        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
          Your Resume,{' '}
          <span className="text-primary">
            Perfected
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-foreground/65 mb-8 leading-relaxed max-w-xl mx-auto">
          Get instant ATS analysis, AI-powered feedback, and actionable improvements. Stand out to recruiters in seconds.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
          <Button
            size="lg"
            onClick={scrollToTool}
            className="w-full sm:w-auto"
          >
            Start Free Analysis
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollToSection('generator')}
            className="w-full sm:w-auto"
          >
            Learn More
          </Button>
        </div>

        {/* Social proof */}
        <div className="text-sm text-foreground/50 font-medium">
          Trusted by professionals at <span className="text-foreground/70">Google, Meta, Apple</span> and more
        </div>
      </div>
    </section>
  );
}
