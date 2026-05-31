import React from 'react';

const Header = ({ title = 'My App' }) => {
  return (
    <header className="bg-light py-3 border-bottom">
      <div className="container">
        <h1 className="h4 mb-0">{title}</h1>
      </div>
    </header>
  );
};

export default Header;
