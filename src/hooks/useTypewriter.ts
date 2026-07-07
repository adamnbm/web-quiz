import { useState, useEffect } from 'react';
import { useAudio } from '../audio/AudioContext';

export const useTypewriter = (text: string, speed: number = 30) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { playTypingSFX } = useAudio(); // We need to add this to AudioContext

  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    let i = 0;

    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.substring(0, i + 1));
        
        // Play typing sound occasionally to avoid overwhelming audio
        if (i % 3 === 0 && text[i] !== ' ') {
          playTypingSFX();
        }
        
        i++;
      } else {
        clearInterval(timer);
        setIsTyping(false);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, playTypingSFX]);

  const skipTyping = () => {
    setDisplayedText(text);
    setIsTyping(false);
  };

  return { displayedText, isTyping, skipTyping };
};
