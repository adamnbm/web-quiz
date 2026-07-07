// InvestigationScene.tsx
// Full-screen interactive field exploration page.
// Route: /investigation/scene/:locationId
//
// Players click pulsing hotspots to collect clues.
// A detective notebook HUD tracks progress.
// When all clues in this scene are found the player is auto-returned to the board.

import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, CheckCircle } from 'lucide-react';

import { LOCATION_SCENES } from '../../data/locations';
import { useInvestigation } from '../../context/InvestigationContext';
import { useAudio } from '../../audio/AudioContext';
import { CluePopup } from '../../components/UI/CluePopup';
import type { Clue } from '../../types/location';

// ──────────────────────────────────────────────────────────
// Small ambient particle overlay, colour-tinted per scene
// ──────────────────────────────────────────────────────────
const PARTICLES = Array.from({ length: 18 }, (_, i) => i);

const AmbientParticles: React.FC<{ color: string }> = ({ color }) => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
    {PARTICLES.map((i) => (
      <motion.div
        key={i}
        className="absolute rounded-full"
        style={{
          width: Math.random() * 6 + 3,
          height: Math.random() * 6 + 3,
          backgroundColor: color,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          boxShadow: `0 0 8px 3px ${color}`,
          opacity: 0,
        }}
        animate={{
          y: [0, -(Math.random() * 80 + 40)],
          x: [(Math.random() - 0.5) * 60],
          opacity: [0, 0.7, 0],
          scale: [0, 1.4, 0],
        }}
        transition={{
          duration: Math.random() * 4 + 3,
          repeat: Infinity,
          delay: Math.random() * 6,
          ease: 'easeInOut',
        }}
      />
    ))}
  </div>
);

// ──────────────────────────────────────────────────────────
// Pulsing clue hotspot button
// ──────────────────────────────────────────────────────────
interface HotspotProps {
  clue: Clue;
  isFound: boolean;
  accentColor: string;
  onClick: () => void;
}

const ClueHotspot: React.FC<HotspotProps> = ({ clue, isFound, accentColor, onClick }) => (
  <div
    className="absolute"
    style={{ top: clue.position.top, left: clue.position.left, transform: 'translate(-50%, -50%)' }}
  >
    {isFound ? (
      // Found state – static green check
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', bounce: 0.5 }}
        className="w-12 h-12 rounded-full bg-green-500/90 flex items-center justify-center shadow-lg cursor-default"
      >
        <CheckCircle size={24} className="text-white" />
      </motion.div>
    ) : (
      // Not-found state – pulsing glow button
      <motion.button
        onClick={onClick}
        className="relative w-14 h-14 rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
        style={{ backgroundColor: accentColor + '33', border: `2px solid ${accentColor}` }}
        whileHover={{ scale: 1.18 }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Outer pulse ring */}
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ border: `3px solid ${accentColor}` }}
          animate={{ scale: [1, 1.9, 1], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        />
        {/* Second pulse ring */}
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ border: `2px solid ${accentColor}` }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
        />
        {/* Emoji */}
        <span className="text-2xl z-10 select-none drop-shadow-md">{clue.emoji}</span>
      </motion.button>
    )}

    {/* Floating label */}
    <motion.div
      className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-white text-xs font-bold bg-black/60 backdrop-blur-sm px-2.5 py-0.5 rounded-full pointer-events-none"
      animate={{ opacity: isFound ? 0.6 : [0.7, 1, 0.7] }}
      transition={{ duration: 2.5, repeat: Infinity }}
    >
      {clue.label}
    </motion.div>
  </div>
);

// ──────────────────────────────────────────────────────────
// Detective Notebook HUD (top-right panel)
// ──────────────────────────────────────────────────────────
interface NotebookHUDProps {
  clues: Clue[];
  foundClueIds: Set<string>;
  accentColor: string;
}

const NotebookHUD: React.FC<NotebookHUDProps> = ({ clues, foundClueIds, accentColor }) => {
  const [open, setOpen] = useState(true);
  const found = foundClueIds.size;
  const total = clues.length;

  return (
    <div className="absolute top-4 right-4 z-30">
      <motion.div
        className="bg-[#0f2c1a]/90 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
        style={{ minWidth: 180 }}
        animate={{ height: open ? 'auto' : 52 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center justify-between gap-2 w-full px-4 py-3 text-white font-bold text-sm"
        >
          <span className="flex items-center gap-2">
            <BookOpen size={16} style={{ color: accentColor }} />
            Buku Investigasi
          </span>
          <span
            className="text-xs font-extrabold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: accentColor + '33', color: accentColor }}
          >
            {found} / {total}
          </span>
        </button>

        {/* Clue checklist */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-4 pb-3 flex flex-col gap-2"
            >
              {/* Mini progress bar */}
              <div className="h-1 bg-white/10 rounded-full mb-1 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: accentColor }}
                  animate={{ width: `${(found / total) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {clues.map((clue) => {
                const isFound = foundClueIds.has(clue.id);
                return (
                  <motion.div
                    key={clue.id}
                    className={`flex items-center gap-2 text-xs ${isFound ? 'text-white/80' : 'text-white/40'}`}
                    animate={{ opacity: isFound ? 1 : 0.45 }}
                  >
                    <motion.div
                      className="w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0"
                      style={{
                        borderColor: isFound ? accentColor : '#ffffff30',
                        backgroundColor: isFound ? accentColor : 'transparent',
                      }}
                      animate={{ scale: isFound ? [1, 1.3, 1] : 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      {isFound && <CheckCircle size={10} className="text-white" />}
                    </motion.div>
                    <span>{clue.label}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────
// Scene completion flash overlay
// ──────────────────────────────────────────────────────────
const CompletionFlash: React.FC<{ color: string; sceneName: string }> = ({ color, sceneName }) => (
  <motion.div
    className="absolute inset-0 z-50 flex flex-col items-center justify-center"
    initial={{ opacity: 0 }}
    animate={{ opacity: [0, 1, 1, 0] }}
    transition={{ duration: 2.4, times: [0, 0.2, 0.8, 1] }}
  >
    <div className="absolute inset-0 bg-black/70" />
    <motion.div
      className="relative z-10 flex flex-col items-center gap-4"
      initial={{ scale: 0.6, y: 30 }}
      animate={{ scale: 1, y: 0 }}
      transition={{ type: 'spring', bounce: 0.4, delay: 0.1 }}
    >
      <div
        className="text-6xl w-24 h-24 rounded-full flex items-center justify-center shadow-2xl"
        style={{ backgroundColor: color + '33', border: `3px solid ${color}` }}
      >
        ✅
      </div>
      <h2 className="text-white font-extrabold text-2xl drop-shadow-lg text-center">
        {sceneName} Selesai!
      </h2>
      <p className="text-white/70 text-sm">Semua petunjuk berhasil dikumpulkan</p>
    </motion.div>
  </motion.div>
);

// ──────────────────────────────────────────────────────────
// Main page component
// ──────────────────────────────────────────────────────────
export const InvestigationScene: React.FC = () => {
  const { locationId } = useParams<{ locationId: string }>();
  const navigate = useNavigate();
  const { collectClue, isClueFound, locationCluesFound, isLocationComplete } = useInvestigation();
  const { playClickSFX, playHoverSFX, playPaperSFX } = useAudio();

  const scene = LOCATION_SCENES.find((s) => s.id === locationId);

  const [activeClue, setActiveClue] = useState<Clue | null>(null);
  const [showCompletion, setShowCompletion] = useState(false);
  const [completionHandled, setCompletionHandled] = useState(false);

  const foundSet: Set<string> = new Set(
    scene?.clues.filter((c) => isClueFound(scene.id, c.id)).map((c) => c.id) ?? []
  );

  const cluesFound = scene ? locationCluesFound(scene.id) : 0;
  const complete = scene ? isLocationComplete(scene.id, scene.clues.length) : false;

  // Auto-navigate back after completion flash
  useEffect(() => {
    if (complete && !completionHandled) {
      setCompletionHandled(true);
      setShowCompletion(true);
      const timer = setTimeout(() => navigate('/investigation'), 2600);
      return () => clearTimeout(timer);
    }
  }, [complete, completionHandled, navigate]);

  const handleHotspotClick = useCallback(
    (clue: Clue) => {
      if (isClueFound(scene!.id, clue.id)) return;
      playPaperSFX();
      setActiveClue(clue);
    },
    [scene, isClueFound, playPaperSFX]
  );

  const handleConfirmClue = useCallback(() => {
    if (!scene || !activeClue) return;
    playClickSFX();
    collectClue(scene.id, activeClue.id);
    setActiveClue(null);
  }, [scene, activeClue, collectClue, playClickSFX]);

  const handlePopupClose = useCallback(() => {
    playClickSFX();
    setActiveClue(null);
  }, [playClickSFX]);

  if (!scene) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#0f2c1a] text-white">
        <p>Lokasi tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0f2c1a]">
      {/* ── Background image ── */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: `url(${scene.backgroundAsset})` }}
      />
      {/* Dark vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 z-0" />

      {/* Ambient particles */}
      <AmbientParticles color={scene.accentColor} />

      {/* ── Top bar ── */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 pt-4 pb-2">
        <button
          onClick={() => { playClickSFX(); navigate('/investigation'); }}
          onMouseEnter={playHoverSFX}
          className="flex items-center gap-2 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 backdrop-blur-sm px-4 py-2 rounded-xl transition-all font-semibold text-sm shadow"
        >
          <ArrowLeft size={16} /> Kembali ke Papan
        </button>

        {/* Scene title */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-white font-extrabold text-lg drop-shadow-lg">{scene.name}</h1>
          <p className="text-white/60 text-xs">{scene.subtitle}</p>
        </motion.div>

        {/* Clue counter pill */}
        <div
          className="text-xs font-extrabold px-3 py-1.5 rounded-full backdrop-blur-sm"
          style={{ backgroundColor: scene.accentColor + '33', color: scene.accentColor, border: `1px solid ${scene.accentColor}55` }}
        >
          {cluesFound} / {scene.clues.length} petunjuk
        </div>
      </div>

      {/* ── Notebook HUD ── */}
      <NotebookHUD
        clues={scene.clues}
        foundClueIds={foundSet}
        accentColor={scene.accentColor}
      />

      {/* ── Clue hotspots ── */}
      <div className="absolute inset-0 z-20">
        {scene.clues.map((clue) => (
          <ClueHotspot
            key={clue.id}
            clue={clue}
            isFound={isClueFound(scene.id, clue.id)}
            accentColor={scene.accentColor}
            onClick={() => handleHotspotClick(clue)}
          />
        ))}
      </div>

      {/* ── Hint banner (shown until first clue found) ── */}
      <AnimatePresence>
        {cluesFound === 0 && (
          <motion.div
            className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0, 1, 1, 0.6], y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse' }}
          >
            <div className="bg-black/60 backdrop-blur-sm text-white/80 text-sm font-semibold px-5 py-2 rounded-full shadow-lg">
              👆 Ketuk titik bercahaya untuk mengumpulkan petunjuk
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Clue popup ── */}
      <CluePopup
        clue={activeClue}
        accentColor={scene.accentColor}
        onConfirm={handleConfirmClue}
        onClose={handlePopupClose}
      />

      {/* ── Completion flash ── */}
      <AnimatePresence>
        {showCompletion && (
          <CompletionFlash color={scene.accentColor} sceneName={scene.name} />
        )}
      </AnimatePresence>
    </div>
  );
};
