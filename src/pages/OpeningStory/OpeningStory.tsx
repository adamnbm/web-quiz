import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../../components/UI/Button';
import { Character } from '../../components/Character/Character';
import { UnhealthyForest } from '../../components/Background/UnhealthyForest';
import { DialogBox } from '../../components/Dialog/DialogBox';
import { useAudio } from '../../audio/AudioContext';
import { Search, Home } from 'lucide-react';

import unhealthyForestBg from '../../assets/backgrounds/unhealthy_forest.png';
import arborSprite from '../../assets/characters/arbor.png';

const STORY_LINES = [
  "Halo Detektif! Selamat datang di Hutan Pasir Putih.",
  "Hutan kita sedang dalam bahaya besar.",
  "Populasi ular tiba-tiba menurun drastis.",
  "Rumput mulai mengering dan beberapa hewan mulai menghilang.",
  "Aku membutuhkan bantuanmu untuk mencari tahu apa yang sebenarnya terjadi.",
  "Apakah kamu siap memulai penyelidikan?"
];

export const OpeningStory: React.FC = () => {
  const navigate = useNavigate();
  const { playStoryBGM } = useAudio();
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [showOptions, setShowOptions] = useState(false);
  const [isWaving, setIsWaving] = useState(true);

  useEffect(() => {
    playStoryBGM();
    
    // Stop waving after the first line
    if (currentLineIndex > 0) {
      setIsWaving(false);
    }
  }, [playStoryBGM, currentLineIndex]);

  const handleNextLine = () => {
    if (currentLineIndex < STORY_LINES.length - 1) {
      setCurrentLineIndex(prev => prev + 1);
    } else {
      setShowOptions(true);
    }
  };

  const handleInvestigation = () => {
    // Optionally stop story BGM or transition it
    navigate('/investigation');
  };

  const handleBackToMenu = () => {
    navigate('/');
  };

  return (
    <UnhealthyForest imageSrc={unhealthyForestBg}>
      {/* Two-section layout: character on top, dialog on bottom */}
      <div className="min-h-screen w-full flex flex-col">

        {/* === TOP SECTION: Character area === */}
        <div className="flex-1 flex items-end justify-end pr-10 md:pr-32 pb-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96"
          >
            <Character
              imageSrc={arborSprite}
              altText="Arbor"
              isWaving={isWaving}
              isBlinking={true}
            />
          </motion.div>
        </div>

        {/* === BOTTOM SECTION: Dialog / Options === */}
        <div className="flex-shrink-0 w-full z-30">
          <AnimatePresence mode="wait">
            {!showOptions ? (
              <motion.div
                key={`dialog-${currentLineIndex}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                className="w-full px-4 md:px-8 pb-6"
              >
                <DialogBox
                  characterName="Arbor"
                  text={STORY_LINES[currentLineIndex]}
                  onComplete={handleNextLine}
                  isLastLine={currentLineIndex === STORY_LINES.length - 1}
                />
              </motion.div>
            ) : (
              <motion.div
                key="player-options"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full flex justify-center px-4 pb-12"
              >
                <div className="flex flex-col gap-4 w-full max-w-md">
                  <Button
                    variant="primary"
                    icon={<Search size={24} />}
                    onClick={handleInvestigation}
                    className="w-full text-xl py-5"
                  >
                    Ya, aku siap!
                  </Button>
                  <Button
                    variant="outline"
                    icon={<Home size={24} />}
                    onClick={handleBackToMenu}
                    className="w-full text-xl py-5 bg-white"
                  >
                    Kembali ke Menu
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </UnhealthyForest>
  );
};
