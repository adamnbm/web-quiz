// Investigation.tsx — The Investigation Board
// Shows 4 location cards with per-scene clue progress.
// "Diskusi dengan Arbor" unlocks only when all 12 clues are collected.

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MessageCircle, Search } from 'lucide-react';
import { UnhealthyForest } from '../../components/Background/UnhealthyForest';
import { LocationCard } from '../../components/UI/LocationCard';
import { Button } from '../../components/UI/Button';
import { useAudio } from '../../audio/AudioContext';
import { useInvestigation, GRAND_TOTAL } from '../../context/InvestigationContext';
import { LOCATION_SCENES } from '../../data/locations';

import unhealthyForestBg from '../../assets/backgrounds/unhealthy_forest.png';

export const Investigation: React.FC = () => {
  const navigate = useNavigate();
  const { playClickSFX, playHoverSFX } = useAudio();
  const { locationCluesFound, totalCluesFound, allComplete } = useInvestigation();

  const progressPct = Math.round((totalCluesFound / GRAND_TOTAL) * 100);

  return (
    <UnhealthyForest imageSrc={unhealthyForestBg}>
      <div className="h-screen w-full flex flex-col overflow-hidden">

        {/* ── Top Bar ── */}
        <div className="flex-shrink-0 flex items-center justify-between px-5 pt-4 pb-2 z-30">
          <button
            onClick={() => { playClickSFX(); navigate('/opening'); }}
            onMouseEnter={playHoverSFX}
            className="flex items-center gap-2 text-white/80 hover:text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm px-4 py-2 rounded-xl transition-all font-semibold text-sm"
          >
            <ArrowLeft size={18} /> Kembali
          </button>

          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-white font-extrabold text-xl drop-shadow-lg tracking-wide">
              🔍 Papan Investigasi
            </h1>
            <p className="text-white/60 text-xs">Selidiki semua lokasi untuk melanjutkan</p>
          </motion.div>

          {/* Global progress pill */}
          <div className="bg-black/30 backdrop-blur-sm text-white font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-1.5">
            <Search size={14} />
            {totalCluesFound} / {GRAND_TOTAL} Petunjuk
          </div>
        </div>

        {/* ── Global Progress Bar ── */}
        <div className="flex-shrink-0 px-5 pb-2">
          <div className="h-2 bg-white/15 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
          </div>
          <p className="text-center text-white/50 text-xs mt-1">{progressPct}% Investigasi Selesai</p>
        </div>

        {/* ── Instruction strip ── */}
        <div className="flex-shrink-0 px-5 pb-2">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 text-center">
            <p className="text-white/75 text-sm font-medium">
              🗺️ Pilih lokasi investigasi di bawah untuk mengumpulkan petunjuk
            </p>
          </div>
        </div>

        {/* ── Location Cards Grid ── */}
        <div className="flex-1 overflow-y-auto px-5 pb-2">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-full">
            {LOCATION_SCENES.map((scene, index) => {
              const cluesFound = locationCluesFound(scene.id);
              return (
                <LocationCard
                  key={scene.id}
                  scene={scene}
                  cluesFound={cluesFound}
                  totalClues={scene.clues.length}
                  index={index}
                  onClick={() => {
                    playClickSFX();
                    navigate(`/investigation/scene/${scene.id}`);
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div className="flex-shrink-0 flex flex-col items-center gap-2 px-5 py-4">
          <AnimatePresence mode="wait">
            {allComplete ? (
              <motion.div
                key="cta-active"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', bounce: 0.45 }}
              >
                <Button
                  variant="primary"
                  icon={<MessageCircle size={22} />}
                  onClick={() => { playClickSFX(); navigate('/chat'); }}
                  className="text-base px-8 py-3 shadow-2xl"
                >
                  Diskusi dengan Arbor
                </Button>
              </motion.div>
            ) : (
              <motion.p
                key="cta-locked"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white/45 text-sm text-center"
              >
                🔒 Kumpulkan semua {GRAND_TOTAL} petunjuk untuk membuka diskusi dengan Arbor
              </motion.p>
            )}
          </AnimatePresence>
        </div>

      </div>
    </UnhealthyForest>
  );
};
