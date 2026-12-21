import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import Horizon from "@/components/sections/Horizon";
import PartnerMarquee from "@/components/ui/PartnerMarquee";
import ClearLandMine from "@/components/preview/ClearLandMine";
import FieldReel from "@/components/preview/FieldReel";
import Hero from "@/components/preview/Hero";
import PressWithEmbeds from "@/components/preview/PressWithEmbeds";
import PreviewNav from "@/components/preview/PreviewNav";
import Reach from "@/components/preview/Reach";
import Stack from "@/components/preview/Stack";
import Statement from "@/components/preview/Statement";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";

/**
 * Home page, redesign. Its own sections live in components/preview (named for
 * where it was first reviewed); the rest are shared with the previous design,
 * which is kept unlisted at /preview for comparison.
 */
export default function Home() {
  return (
    <>
      <PreviewNav />
      <main>
        <Hero />
        <Statement />
        <ClearLandMine />
        <FieldReel />
        <Stack />
        <Horizon />
        <PressWithEmbeds />
        <Reach />
        <PartnerMarquee />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
