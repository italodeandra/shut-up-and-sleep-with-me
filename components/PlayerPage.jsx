import { Suspense } from "react";
import RufflePlayer from "./RufflePlayer";

export default function PlayerPage() {
  return (
    <div className="shell">
      <Suspense fallback={<main className="playerHost" />}>
        <RufflePlayer />
      </Suspense>
    </div>
  );
}
