import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import Horizon from "@/components/sections/Horizon";
import PartnerMarquee from "@/components/ui/PartnerMarquee";
import ClearLandMine from "@/components/preview/ClearLandMine";
import FieldReel from "@/components/preview/FieldReel";
import Hero from "@/components/preview/Hero";
import PressWithEmbeds from "@/components/preview/PressWithEmbeds";
import PreviewNav from "@/components/preview/PreviewNav";
import Stack from "@/components/preview/Stack";
import Statement from "@/components/preview/Statement";

/**
 * Redesign candidate for the home page. New sections live in
 * components/preview; the rest are the live site's own, unchanged.
 */
export default function PreviewPage() {
  return (
    <>
      <PreviewNav />
      <main>
        <Hero />
        <Statement />
        <Stack />
        <ClearLandMine />
        <FieldReel />
        <Horizon />
        <PressWithEmbeds />
        <PartnerMarquee />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
