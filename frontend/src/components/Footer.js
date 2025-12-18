import React from 'react';
import '../styles/footer.css';
import theme from '../theme/theme';

export default function Footer() {
  return (
    <footer className="app-footer" style={{background: theme.footerBg}}>
      <div className="container">© 2025 Registration App</div>
    </footer>
  );
}
