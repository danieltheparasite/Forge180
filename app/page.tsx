import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { BootSequence, FinalCta, FloatingNav, Footer, GlassWord, Loop, Marquee, MobileHero, OpenSource, OperatorTeaser, Rewards, TwoPaths } from "@/components/landing";

export default function Home() {
  return (
    <main className="dark bg-background text-foreground">
      <FloatingNav />
      <div className="hidden lg:block"><OrbitHero /></div>
      <MobileHero />
      <Marquee />
      <BootSequence />
      <GlassWord />
      <TwoPaths />
      <Loop />
      <OperatorTeaser />
      <Rewards />
      <OpenSource />
      <FinalCta />
      <Footer />
    </main>
  );
}
