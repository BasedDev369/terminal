import React from 'react';
import { Menu } from 'lucide-react';

interface MobileHeaderProps {
  onOpenMenu: () => void;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({ onOpenMenu }) => {
  return (
    <div className="md:hidden h-14 border-b border-zinc-800 flex items-center justify-between px-4 bg-zinc-950/80 backdrop-blur-md z-40 sticky top-0">
      <div className="font-medium text-zinc-100 tracking-tighter text-lg">BASED.</div>
      <button onClick={onOpenMenu} className="text-zinc-400 hover:text-white transition-colors">
        <Menu size={24} />
      </button>
    </div>
  );
};