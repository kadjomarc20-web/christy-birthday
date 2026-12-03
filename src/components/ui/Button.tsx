import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent shadow-[0_10px_30px_-10px] shadow-accent/60 hover:opacity-90",
  outline: "border border-accent/30 text-accent hover:bg-accent hover:text-on-accent",
  "outline-light": "border border-white/40 text-white hover:bg-white/10",
  ghost: "text-text hover:bg-accent-soft",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

type Props = {
  to?: string;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Transition de page pour un lien interne (ex. "velvet") */
  transition?: string;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<"button">, "className" | "children">;

// Un seul bouton pour tout le site :
//  - to   → lien interne (react-router)
//  - href → lien externe (nouvel onglet)
//  - sinon → vrai <button> (onClick, type="submit", disabled…)
export function Button({ to, href, variant = "primary", size = "md", className, transition, children, ...rest }: Props) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (to)
    return (
      <Link to={to} data-transition={transition} className={classes}>
        {children}
      </Link>
    );
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
