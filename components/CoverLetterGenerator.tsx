'use client';

import React, { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Input } from './Input';

export function CoverLetterGenerator() {
  const [jobTitle, setJobTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState('');

  const handleGenerate = async () => {
    if (!jobTitle || !companyName) return;

    setIsGenerating(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const mockLetter = `Dear Hiring Manager,

I am writing to express my strong interest in the ${jobTitle} position at ${companyName}. With my proven track record of delivering exceptional results and passion for innovation, I am confident I would be a valuable addition to your team.

Throughout my career, I have developed a deep expertise in solving complex challenges and leading teams to achieve ambitious goals. My experience in [relevant field] has equipped me with the skills and insights necessary to excel in this role and contribute meaningfully to your organization.

What particularly excites me about this opportunity is ${companyName}'s commitment to [company values/mission]. I am eager to bring my technical expertise, creative problem-solving abilities, and collaborative spirit to help drive innovation and success.

I would welcome the opportunity to discuss how my background, skills, and enthusiasm can contribute to ${companyName}'s continued growth and success.

Thank you for considering my application.

Sincerely,
[Your Name]`;

    setGeneratedLetter(mockLetter);
    setIsGenerating(false);
  };

  return (
    <section id="generator" className="py-20 md:py-32 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
            Cover Letter Generator
          </h2>
          <p className="text-base md:text-lg text-foreground/60">
            Craft a compelling cover letter tailored to your target role in seconds
          </p>
        </div>

        {/* Generator Card */}
        <Card>
          {!generatedLetter ? (
            <div className="space-y-6">
              {/* Job Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Job Title"
                  placeholder="e.g., Senior Product Designer"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                />
                <Input
                  label="Company Name"
                  placeholder="e.g., Google, Apple, Meta"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
              </div>

              {/* Generate Button */}
              <Button
                size="lg"
                onClick={handleGenerate}
                isLoading={isGenerating}
                disabled={!jobTitle || !companyName || isGenerating}
                className="w-full"
              >
                {isGenerating ? 'Generating...' : 'Generate Cover Letter'}
              </Button>
            </div>
          ) : (
            /* Generated Letter */
            <div className="space-y-6">
              {/* Back Button */}
              <Button
                variant="outline"
                onClick={() => setGeneratedLetter('')}
                className="mb-4"
              >
                ← Generate Another
              </Button>

              {/* Letter Content */}
              <Card>
                <div className="whitespace-pre-wrap text-foreground/75 leading-relaxed font-sans text-sm">
                  {generatedLetter}
                </div>
              </Card>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="outline"
                  className="flex-1 text-sm"
                  onClick={() => {
                    navigator.clipboard.writeText(generatedLetter);
                    alert('Copied to clipboard!');
                  }}
                >
                  Copy to Clipboard
                </Button>
                <Button
                  className="flex-1 text-sm"
                  onClick={() => {
                    const element = document.createElement('a');
                    element.setAttribute(
                      'href',
                      'data:text/plain;charset=utf-8,' + encodeURIComponent(generatedLetter)
                    );
                    element.setAttribute('download', 'cover-letter.txt');
                    element.style.display = 'none';
                    document.body.appendChild(element);
                    element.click();
                    document.body.removeChild(element);
                  }}
                >
                  Download as Text
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
