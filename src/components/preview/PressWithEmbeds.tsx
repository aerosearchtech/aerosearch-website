import Press from "@/components/sections/Press";
import PressEmbeds from "@/components/sections/PressEmbeds";

/** The live Press section, followed by the Instagram and LinkedIn posts it is held back from showing. */
export default function PressWithEmbeds() {
  return (
    <>
      <Press />
      <div className="shell -mt-12 pb-24 md:-mt-20 md:pb-36">
        <PressEmbeds />
      </div>
    </>
  );
}
