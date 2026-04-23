'use client';

import React, { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Textarea, Select } from './Input';

const ROLE_OPTIONS = [
  { value: 'developer', label: 'Software Developer' },
  { value: 'designer', label: 'UI/UX Designer' },
  { value: 'analyst', label: 'Data Analyst' },
];

interface AnalysisResult {
  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  improvedSummary: string;
}

export function ResumeAnalyzer() {
  const [resume, setResume] = useState('');
  const [role, setRole] = useState('developer');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!resume.trim()) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock result data
    const mockResult: AnalysisResult = {
      atsScore: 78,
      strengths: [
        'Clear formatting and professional structure',
        'Quantifiable achievements and metrics',
        'Relevant keywords for the role',
        'Strong action verbs throughout',
      ],
      weaknesses: [
        'Missing specific technical skills section',
        'Some dates could be formatted more consistently',
        'Limited use of industry-specific keywords',
      ],
      suggestions: [
        'Add a dedicated "Technical Skills" section with industry keywords',
        'Expand on impact metrics for each role',
        'Include certifications if applicable',
        'Use more specific job-related keywords from job descriptions',
      ],
      improvedSummary:
        'Results-driven professional with proven track record of delivering high-impact solutions. Skilled in [technology stack], with 5+ years of experience leading projects and mentoring teams. Passionate about continuous learning and driving innovation.',
    };

    setResult(mockResult);
    setIsLoading(false);
  };

  return (
    <section id="analyzer" className="py-20 md:py-32 px-4 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
            AI Resume Analysis
          </h2>
          <p className="text-base md:text-lg text-foreground/60">
            Upload your resume and get instant ATS scores, actionable feedback, and personalized recommendations
          </p>
        </div>

        {/* Main Tool Card */}
        {!result ? (
          <Card className="space-y-6">
            {/* Resume Input */}
            <div>
              <Textarea
                label="Paste Your Resume"
                placeholder="Paste your resume text here..."
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                rows={10}
              />
            </div>

            {/* Role Selector */}
            <div>
              <Select
                label="Target Role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                options={ROLE_OPTIONS}
              />
            </div>

            {/* Analyze Button */}
            <Button
              size="lg"
              onClick={handleAnalyze}
              isLoading={isLoading}
              disabled={!resume.trim() || isLoading}
              className="w-full"
            >
              {isLoading ? 'Analyzing...' : 'Analyze My Resume'}
            </Button>
          </Card>
        ) : (
          /* Results Section */
          <div className="space-y-6">
            {/* Back Button */}
            <Button
              variant="outline"
              onClick={() => setResult(null)}
              className="mb-4"
            >
              ← Analyze Another Resume
            </Button>

            {/* ATS Score */}
            <Card className="border-2 border-primary/20">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                <div>
                  <h3 className="text-sm font-semibold text-foreground/50 uppercase tracking-wide mb-2">
                    ATS Compatibility Score
                  </h3>
                  <div className="text-7xl font-bold text-primary">
                    {result.atsScore}
                  </div>
                  <p className="text-sm text-foreground/60 mt-2">
                    Strong ATS compatibility detected
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="w-full md:w-48">
                  <div className="h-2 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-1000"
                      style={{ width: `${result.atsScore}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Two Column Layout */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Strengths */}
              <Card>
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-sm">✓</span>
                  Strengths
                </h3>
                <ul className="space-y-3">
                  {result.strengths.map((strength, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-foreground/75 text-sm"
                    >
                      <span className="text-green-600 font-bold flex-shrink-0">•</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Weaknesses */}
              <Card>
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-sm">!</span>
                  Areas to Improve
                </h3>
                <ul className="space-y-3">
                  {result.weaknesses.map((weakness, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-foreground/75 text-sm"
                    >
                      <span className="text-amber-600 font-bold flex-shrink-0">•</span>
                      <span>{weakness}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Suggestions */}
            <Card>
              <h3 className="text-lg font-semibold text-foreground mb-4">Actionable Suggestions</h3>
              <ul className="space-y-3">
                {result.suggestions.map((suggestion, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-foreground/75">
                    <span className="text-primary font-semibold flex-shrink-0 text-sm bg-primary/10 px-2 py-0.5 rounded">
                      {idx + 1}
                    </span>
                    <span className="text-sm">{suggestion}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Improved Summary */}
            <Card className="border-2 border-primary/30 bg-primary/5">
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Enhanced Professional Summary
              </h3>
              <p className="text-foreground/75 leading-relaxed text-sm">
                {result.improvedSummary}
              </p>
              <Button variant="outline" size="sm" className="mt-4 text-xs">
                Copy to Clipboard
              </Button>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
