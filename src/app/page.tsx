// app/page.tsx
import HeroSection from '@/components/HeroSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import GitHubRepos from '@/components/GitHubRepos';
import DevTools from '@/components/DevTools';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ExperienceSection />
      <SkillsSection />
      <GitHubRepos />
      <DevTools />
    </main>
  );
}
