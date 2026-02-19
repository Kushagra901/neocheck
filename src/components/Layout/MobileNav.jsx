import React from 'react';
import { Menu } from 'lucide-react';

const MobileNav = ({ onMenuClick }) => {
  return (
    <div className="mobile-nav">
      <button className="menu-btn" onClick={onMenuClick}>
        <Menu size={24} />
      </button>
      <span className="logo">NEOCHECK</span>
      <div style={{ width: 24 }} />
    </div>
  );
};

export default MobileNav;