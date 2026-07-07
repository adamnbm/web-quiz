import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, BookOpen, Trophy, Settings, Volume2, VolumeX } from 'lucide-react';
import { Button } from '../../components/UI/Button';
import { Character } from '../../components/Character/Character';
import { ImageBackground } from '../../components/Background/ImageBackground';
import { useAudio } from '../../audio/AudioContext';

import forestBg from '../../assets/backgrounds/forest.png';
import arborSprite from '../../assets/characters/arbor.png';

export const MainMenu: React.FC = () => {
  const navigate = useNavigate();
  const { isBgmPlaying, toggleBgm, playHoverSFX, playClickSFX } = useAudio();

  return (
    <ImageBackground imageSrc={forestBg}>
      {/* Outer container: exactly one viewport height, no overflow */}
      <div className="h-screen w-full flex flex-col overflow-hidden">

        {/* ── Top bar ── */}
        <div className="flex-shrink-0 flex items-center justify-end px-6 pt-4 pb-2">
          <button
            onClick={() => { playClickSFX(); toggleBgm(); }}
            onMouseEnter={playHoverSFX}
            className="p-3 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all shadow-lg"
            aria-label="Toggle Background Music"
          >
            {isBgmPlaying ? <Volume2 size={22} /> : <VolumeX size={22} />}
          </button>
        </div>

        {/* ── Main content: left text+buttons | right character ── */}
        <div className="flex-1 flex flex-row items-center justify-between px-8 md:px-16 lg:px-24 gap-4 overflow-hidden">

          {/* Left side */}
          <motion.div
            className="flex flex-col items-start gap-5 z-10 w-full md:w-1/2"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Title card */}
            <div className="glass-panel px-7 py-5 rounded-3xl">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[var(--color-forest-dark)] drop-shadow-md leading-tight mb-2">
                🌳 Misteri Hutan<br />Pasir Putih
              </h1>
              <h2 className="text-base md:text-lg font-semibold text-[var(--color-brown-dark)] bg-white/50 inline-block px-3 py-1 rounded-xl">
                "Petualangan Detektif Ekosistem"
              </h2>
            </div>

            {/* Menu buttons */}
            <motion.div
              className="flex flex-col gap-3 w-full max-w-xs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
            >
              <Button
                variant="primary"
                icon={<Play size={20} />}
                onClick={() => navigate('/opening')}
                className="!py-3 !text-base"
              >
                Mulai Penyelidikan
              </Button>

              <Button
                variant="outline"
                icon={<BookOpen size={20} />}
                onClick={() => navigate('/investigation')}
                className="!py-3 !text-base"
              >
                Cara Bermain
              </Button>

              <Button
                variant="secondary"
                icon={<Trophy size={20} />}
                onClick={() => navigate('/ending')}
                className="!py-3 !text-base"
              >
                Pencapaian
              </Button>

              <Button
                variant="outline"
                icon={<Settings size={20} />}
                onClick={() => {}}
                className="!py-3 !text-base"
              >
                Pengaturan
              </Button>
            </motion.div>
          </motion.div>

          {/* Right side: Arbor character — fills remaining height */}
          <motion.div
            className="hidden md:flex w-1/2 h-full items-end justify-center pb-0 z-10"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: 'backOut' }}
          >
            {/* Constrain character to at most 80% of the panel height */}
            <div className="w-auto" style={{ maxHeight: '82%', aspectRatio: '1/1' }}>
              <Character
                imageSrc={arborSprite}
                altText="Arbor - AI Robot Companion"
                className="w-full h-full"
              />
            </div>
          </motion.div>

        </div>

        {/* ── Footer hint ── */}
        <motion.div
          className="flex-shrink-0 text-center pb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p className="text-white/50 text-xs tracking-widest font-semibold uppercase">
            Misteri Hutan Pasir Putih · Edisi Ekosistem
          </p>
        </motion.div>

      </div>
    </ImageBackground>
  );
};
