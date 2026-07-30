function Header() {
  return (
    <header className="header">
      <a className="logo" href="#">
        <span className="logo-mark">S</span>

        <div>
          <strong>SmartDoc AI</strong>
          <p>Document Intelligence Platform</p>
        </div>
      </a>

      <nav>
        <a href="#features">Features</a>
        <a href="#scanner">Scanner</a>
        <a href="#dashboard">Dashboard</a>
        <a href="#about">About</a>
      </nav>
    </header>
  );
}

export default Header;