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
      className={`flex flex-col items-center justify-center gap-1 text-xs ${
        isActive ? "text-[var(--accent)]" : ""
      }`}
    >
      {children}
    </DomLink>
  );
}
function Nav() {
  return (
    <nav className="grid grid-cols-5 border-t border-[var(--border)] bg-[var(--surface)] p-4">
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
