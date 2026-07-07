import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { MainMenu } from './pages/MainMenu/MainMenu';
import { OpeningStory } from './pages/OpeningStory/OpeningStory';
import { Investigation } from './pages/Investigation/Investigation';
import { InvestigationScene } from './pages/Investigation/InvestigationScene';
import { AIChat } from './pages/AIChat/AIChat';
import { Puzzle } from './pages/Puzzle/Puzzle';
import { Simulation } from './pages/Simulation/Simulation';
import { Ending } from './pages/Ending/Ending';
import { AudioProvider } from './audio/AudioContext';
import { InvestigationProvider } from './context/InvestigationContext';
import { PageTransition } from './components/UI/PageTransition';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"                         element={<PageTransition><MainMenu /></PageTransition>} />
        <Route path="/opening"                  element={<PageTransition><OpeningStory /></PageTransition>} />
        <Route path="/investigation"            element={<PageTransition><Investigation /></PageTransition>} />
        <Route path="/investigation/scene/:locationId" element={<PageTransition><InvestigationScene /></PageTransition>} />
        <Route path="/chat"                     element={<PageTransition><AIChat /></PageTransition>} />
        <Route path="/puzzle"                   element={<PageTransition><Puzzle /></PageTransition>} />
        <Route path="/simulation"               element={<PageTransition><Simulation /></PageTransition>} />
        <Route path="/ending"                   element={<PageTransition><Ending /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <AudioProvider>
      <InvestigationProvider>
        <Router>
          <AnimatedRoutes />
        </Router>
      </InvestigationProvider>
    </AudioProvider>
  );
}

export default App;
