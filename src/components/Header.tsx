import "./Header.css";

interface HeaderProps {
  title?: string;
  tagline?: string;
}

export function Header({
  title = "Chirpy",
  tagline = "Des idées courtes, un fil clair.",
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <h1 className="site-header__title">{title}</h1>
        <p className="site-header__tagline">{tagline}</p>
      </div>
    </header>
  );
}
