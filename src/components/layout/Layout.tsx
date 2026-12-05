import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { TransitionLayer } from "@/components/transitions/TransitionLayer";
import { MusicButton } from "@/components/effects/MusicButton";
import { SmoothScroll } from "./SmoothScroll";

export function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MusicButton />
      <SmoothScroll />
      {/* Calque des transitions de page (cœur, rideau de velours, colonnes) */}
      <TransitionLayer />
    </div>
  );
}
