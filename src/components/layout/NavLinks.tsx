import { NavLink } from "react-router-dom";
import { motion } from "motion/react";
import { navLinks } from "@/data/site";
import { cn } from "@/lib/cn";

// Liens de navigation ; la pastille de la page active glisse d'un lien à l'autre (layoutId).
export function NavLinks({ className, layoutId = "nav-pill", onNavigate }: { className?: string; layoutId?: string; onNavigate?: () => void }) {
  return (
    <nav className={className}>
      {navLinks.map((l) => (
        <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={onNavigate} className="relative px-4 py-2">
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span layoutId={layoutId} className="absolute inset-0 -z-10 rounded-full bg-accent-soft" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span className={cn("transition-colors hover:text-accent", isActive && "font-medium text-accent")}>{l.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
