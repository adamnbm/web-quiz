import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/UI/Button';
import { Home } from 'lucide-react';

export const Simulation: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-beige-base)] text-[var(--color-forest-dark)] p-8">
      <h1 className="text-4xl font-bold mb-4">Ecosystem Simulation</h1>
      <p className="mb-8">This page is a placeholder for future development.</p>
      <Button variant="primary" icon={<Home size={20} />} onClick={() => navigate('/')}>
        Back to Main Menu
      </Button>
    </div>
  );
};
