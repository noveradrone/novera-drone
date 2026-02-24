"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;

    const playVideo = () => {
      const promise = video.play();
      if (promise) {
        promise.catch(() => {
          // Some mobile browsers can still block autoplay in strict power modes.
        });
      }
    };

    playVideo();
    video.addEventListener("loadeddata", playVideo);
    document.addEventListener("visibilitychange", playVideo);
    const intervalId = window.setInterval(playVideo, 1500);

    return () => {
      video.removeEventListener("loadeddata", playVideo);
      document.removeEventListener("visibilitychange", playVideo);
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section id="top" className="relative h-screen overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        defaultMuted
        loop
        playsInline
        controls={false}
        controlsList="nodownload nofullscreen noremoteplayback"
        disablePictureInPicture
        disableRemotePlayback
        preload="auto"
        onEnded={(e) => e.currentTarget.play()}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        poster="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=80"
      >
        <source src="/videos/drone-hero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/55 to-black/90" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 text-xs uppercase tracking-[0.35em] text-blue-200"
        >
          Mariage & Evenement en Normandie
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-gradient text-5xl font-semibold md:text-7xl"
        >
          Novera Drone
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-slate-100 md:text-2xl"
        >
          L’art de capturer vos moments depuis le ciel.
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          href="#contact"
          className="mt-10 rounded-full bg-white px-8 py-3 font-medium text-black transition hover:scale-[1.03]"
        >
          Demander un devis
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-200">
          <span>Scroll</span>
          <span className="h-9 w-5 rounded-full border border-white/60 p-1">
            <span className="block h-2 w-2 animate-bounce rounded-full bg-white" />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
