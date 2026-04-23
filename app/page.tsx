import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ResumeAnalyzer } from '@/components/ResumeAnalyzer';
import { CoverLetterGenerator } from '@/components/CoverLetterGenerator';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ResumeAnalyzer />
      <CoverLetterGenerator />
      <Footer />
    </main>
  );
}
