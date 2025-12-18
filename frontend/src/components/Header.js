import React from 'react';
import '../styles/header.css';
import theme from '../theme/theme';

export default function Header() {
  return (
    <header className="app-header" style={{background: theme.headerBg}}>
      <div className="container header-inner">
        <div className="left-controls">
          <button
            className="home-btn"
            onClick={() => {
              // perform a full reload to ensure fresh data and clear UI state
              window.location.reload();
            }}
            style={{background: theme.buttonColor, color: theme.textOnPrimary}}
          >Home</button>
        </div>
        <div className="brand">
          <div className="logo">📋</div>
          <h1 className="title">Registration Manager</h1>
        </div>
      </div>
    </header>
  );
}
