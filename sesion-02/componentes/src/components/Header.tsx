type HeaderProps = {
  title: string;
};

const Header = ({ title }: HeaderProps) => (
  <header className="header">
    <div className="menuIcon" aria-hidden="true">
      <div className="dashTop"></div>
      <div className="dashBottom"></div>
      <div className="circle"></div>
    </div>
    <h1>{title}</h1>
    <input type="search" className="searchInput" placeholder="Buscar ..." aria-label="Buscar" />
  </header>
);

export default Header;
