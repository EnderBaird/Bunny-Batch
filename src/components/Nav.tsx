import { Link as DomLink, useLocation, type LinkProps } from "react-router-dom";
import {
  CalendarCheck,
  Home,
  ListChecks,
  Rabbit,
  TrendingUp,
} from "lucide-react";
function Link({ children, to }: LinkProps) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <DomLink
      to={to}
      className={` flex flex-col items-center active:bg-[var(--accent)] ${isActive ? "text-[var(--accent)]" : ""} `}>      {children}
    </DomLink>
  );
}
function Nav() {
  return (
    <nav className="nav flex justify-between p-4 border-t border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shrink-0">
      <Link to="/">
        <Home />
        Dashboard
      </Link>
      <Link to="/animals">
        <Rabbit />
        Animals
      </Link>
      <Link to="/demand">
        <TrendingUp />
        Demand
      </Link>
      <Link to="/breading">
        <CalendarCheck />
        Breading
      </Link>
      <Link to="/tasks">
        <ListChecks />
        Tasks
      </Link>
    </nav>
  );
}

export default Nav;
