import { blocksClass, creators, people } from "./characters";
import { LineBlocks } from "./LineBlocks";
import { WorkTiles } from "./WorkTiles";

/** The mission in one sentence, with the people it is about standing in the line. */
export function Mission() {
  return (
    <h1 className="text-[clamp(2.5rem,7.1vw,6.25rem)] leading-[1.08] font-extrabold tracking-display">
      We connect{" "}
      {/* Each drawing stays on the same line as its word. */}
      <span className="whitespace-nowrap">
        creators{" "}
        <LineBlocks blocks={creators} width={330} className={blocksClass} />
      </span>{" "}
      with{" "}
      <span className="whitespace-nowrap">
        people{" "}
        <LineBlocks blocks={people} width={346} className={blocksClass} />
      </span>{" "}
      who value their{" "}
      <span className="whitespace-nowrap">
        work{" "}
        <WorkTiles />
      </span>
    </h1>
  );
}
