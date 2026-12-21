import Press from "@/components/sections/Press";
import PressEmbeds from "@/components/sections/PressEmbeds";

/** The live Press section, followed by the Instagram and LinkedIn posts it is held back from showing. */
export default function PressWithEmbeds() {
  return (
    <>
      <Press />
      <div className="shell -mt-12 pb-12 md:-mt-16 md:pb-16">
        <PressEmbeds />
      </div>
    </>
  );
}
