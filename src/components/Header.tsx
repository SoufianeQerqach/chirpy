import "./Header.css";

interface HeaderProps {
  title?: string;
  tagline?: string;
  followedCount: number;
}

export function Header({
  title = "Chirpy",
  tagline = "Des idées courtes, un fil clair.",
  followedCount,
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__brand">
          <h1 className="site-header__title">{title}</h1>
          <p className="site-header__tagline">{tagline}</p>
        </div>
        <p className="site-header__stats">
          Vous suivez {followedCount}{" "}
          {followedCount <= 1 ? "compte" : "comptes"}
        </p>
      </div>
    </header>
  );
}
