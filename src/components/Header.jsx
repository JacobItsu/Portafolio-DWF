export default function Header() {
  return (
    <header className="header">
      <div className="background-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
      <div className="header__badge">
        <span className="header__badge-dot"></span>
        Portafolio
      </div>
      <h1 className="header__name">Jacobo Rodriguez</h1>
      <p className="header__subtitle">
        Asignaciones del curso de Desarrollo Web Frontend
      </p>
      <span className="header__course">DWF &middot; ITSU</span>
    </header>
  );
}
