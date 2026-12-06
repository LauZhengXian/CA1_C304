import React from 'react';

const pages = ['Rooms board', 'Log item', 'Handover checklist'];

export default function NavBar({ currentPage, onChangePage }) {
  return (
    <nav className="nav">
      {pages.map((pageName) => (
        <button
          key={pageName}
          className={pageName === currentPage ? 'nav-button active' : 'nav-button'}
          onClick={() => onChangePage(pageName)}
        >
          {pageName}
        </button>
      ))}
    </nav>
  );
}