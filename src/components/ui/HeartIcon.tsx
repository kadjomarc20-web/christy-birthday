import { HEART_PATH } from "@/lib/heart";

export function HeartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d={HEART_PATH} fill="currentColor" />
    </svg>
  );
}
