import { Suspense } from "react";
import RufflePlayer from "./RufflePlayer";

export default function PlayerPage() {
  return (
    <div className="shell">
      <header className="topbar">
        <h1 className="title">schild.swf</h1>
        <a href="/raw/schild.swf">Raw SWF</a>
      </header>
      <Suspense fallback={<main className="playerHost" />}>
        <RufflePlayer />
      </Suspense>
    </div>
  );
}
