import React from 'react';

export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="text-base font-semibold text-foreground">
            ResumeAI
          </div>

          {/* Footer Text */}
          <p className="text-center text-sm text-foreground/60">
            Powered by advanced AI to optimize your career prospects
          </p>

          {/* Year */}
          <p className="text-xs text-foreground/50">
            © {new Date().getFullYear()} ResumeAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
