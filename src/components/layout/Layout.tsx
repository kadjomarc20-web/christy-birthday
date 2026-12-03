import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { PageTransition } from "./PageTransition";
import { MusicButton } from "@/components/effects/MusicButton";

export function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />
      <main className="flex-1">
        <PageTransition />
      </main>
      <Footer />
      <MusicButton />
    </div>
  );
}
