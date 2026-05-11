function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold tracking-wider" href="#">
          FITTRACK PRO
        </a>
        <div className="text-light opacity-75 d-none d-sm-block">
          <small>Yönetim Paneli</small>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;