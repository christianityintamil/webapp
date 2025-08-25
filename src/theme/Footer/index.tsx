import React from 'react';
import { FaWhatsapp, FaFacebook } from 'react-icons/fa';

export default function Footer(): JSX.Element {
  return (
    <footer
      style={{
        background: '#181818',
        color: 'white',
        padding: '2rem 1rem',
        textAlign: 'center',
      }}
    >
      <div style={{ marginBottom: '1rem' }}>
        <a
          href="https://wa.me/?text=https%3A%2F%2Fwww.christianityintamil.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          style={{ margin: '0 0.75rem', color: 'white' }}
        >
          <FaWhatsapp size={28} />
        </a>
        <a
          href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.christianityintamil.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          style={{ margin: '0 0.75rem', color: 'white' }}
        >
          <FaFacebook size={28} />
        </a>
      </div>
      <div style={{ marginBottom: '0.5rem' }}>
        <a
          href="mailto:feedback@christianityintamil.com"
          style={{ color: 'white', textDecoration: 'underline' }}
        >
          feedback@christianityintamil.com
        </a>
      </div>
    </footer>
  );
}
