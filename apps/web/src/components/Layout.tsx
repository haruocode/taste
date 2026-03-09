import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { UserSwitcher } from './UserSwitcher';

export const Layout = ({ children }: { children: ReactNode }) => (
  <div className="shell">
    <header className="topbar">
      <Link className="brand" to="/">
        <span className="brand-mark">Taste</span>
        <span className="brand-copy">Spotify-first taste graph</span>
      </Link>
      <nav className="nav">
        <NavLink to="/me">My profile</NavLink>
        <NavLink to="/matches">Matches</NavLink>
      </nav>
      <UserSwitcher />
    </header>
    <main className="content">{children}</main>
  </div>
);
