import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { HeartIcon } from "@/components/ui/HeartIcon";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

// Barre transparente en haut de page, qui devient « verre dépoli » dès qu'on défile.
export function Navbar() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 30));
  // Sur la page Invitation (fond bordeaux), la barre est toujours opaque pour rester lisible
  const solid = scrolled || pathname === "/invitation";

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid ? "border-b border-line bg-bg/75 py-2 backdrop-blur-lg" : "py-4",
      )}
    >
      <div className="mx-auto flex w-[min(1200px,92vw)] items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-accent">
          <HeartIcon className="h-6 w-6" />
          <span className="font-script text-3xl leading-none">{site.herName}</span>
        </Link>
        <div className="flex items-center gap-2">
          <NavLinks className="hidden items-center text-sm md:flex" />
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </motion.header>
  );
}
