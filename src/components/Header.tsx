import { NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

export function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__brand">
          <NavLink to="/feed" className="site-header__title" aria-label="Chirpy, accueil">
            Chirpy
          </NavLink>
        </div>
        <nav className="header__nav">
          {user ? (
            <>
              <NavLink
                to={`/profile/${user.username}`}
                className={({ isActive }) => isActive ? "header__link active" : "header__link"}
              >
                @{user.username}
              </NavLink>
              <button type="button" className="btn btn--outline btn--sm" onClick={logout}>
                Déconnexion
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) => isActive ? "header__link active" : "header__link"}
            >
              Connexion
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
