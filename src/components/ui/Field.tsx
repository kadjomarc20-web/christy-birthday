import { cn } from "@/lib/cn";

// Champ « écrit à la main » : soulignement, police manuscrite
export const inputClass =
  "w-full border-0 border-b-[1.5px] border-accent/25 bg-transparent px-0.5 py-1 font-hand text-2xl text-text outline-none transition-colors placeholder:text-muted/70 focus:border-accent aria-invalid:border-red-500";

type Props = {
  label: React.ReactNode;
  htmlFor: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
};

export function Field({ label, htmlFor, error, className, children }: Props) {
  return (
    <div className={cn("mb-5 flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-xs font-medium uppercase tracking-[.14em] text-accent">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-erreur`} role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
