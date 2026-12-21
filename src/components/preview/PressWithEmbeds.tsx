import Press from "@/components/sections/Press";
import PostMarquee from "./PostMarquee";

/** The live Press section, followed by the posts in one drifting row. */
export default function PressWithEmbeds() {
  return (
    <>
      <Press />
      <div className="shell -mt-12 pb-12 md:-mt-16 md:pb-16">
        <PostMarquee />
      </div>
    </>
  );
}
