import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NavLinks } from "./NavLinks";
import { lockScroll } from "@/lib/smoothScroll";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  // Le menu se ferme quand la page change (sous la transition)
  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    lockScroll(isOpen);
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        className="relative z-50 grid h-10 w-10 cursor-pointer place-items-center rounded-full text-accent"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Portail vers <body> : le flou de la navbar piégerait un élément « fixed » */}
      {createPortal(
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-bg"
          >
            <NavLinks layoutId="nav-pill-mobile" className="flex flex-col items-center gap-4 font-serif text-4xl" />
          </motion.div>
        )}
      </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}
