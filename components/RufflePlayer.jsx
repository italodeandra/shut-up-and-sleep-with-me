"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function RufflePlayer() {
  const hostRef = useRef(null);
  const playerRef = useRef(null);
  const searchParams = useSearchParams();
  const [ruffleLoaded, setRuffleLoaded] = useState(false);

  useEffect(() => {
    if (window.RufflePlayer?.newest) {
      setRuffleLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!ruffleLoaded || !hostRef.current || playerRef.current) {
      return;
    }

    const namee = searchParams.get("namee") || "";
    const swfUrl = new URL("/raw/schild.swf", window.location.href);
    const parameters = {};

    if (namee) {
      swfUrl.searchParams.set("namee", namee);
      parameters.namee = namee;
    }

    const ruffle = window.RufflePlayer.newest();
    const player = ruffle.createPlayer();

    playerRef.current = player;
    hostRef.current.appendChild(player);
    player.ruffle().load({
      url: `${swfUrl.pathname}${swfUrl.search}`,
      parameters,
      autoplay: "off",
      splashScreen: true,
      unmuteOverlay: "visible",
    });
  }, [ruffleLoaded, searchParams]);

  return (
    <>
      <Script src="/ruffle/ruffle.js" strategy="afterInteractive" onLoad={() => setRuffleLoaded(true)} />
      <main ref={hostRef} className="playerHost" />
    </>
  );
}
