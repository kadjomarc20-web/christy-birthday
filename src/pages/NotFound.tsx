import { Button } from "@/components/ui/Button";
import { HeartIcon } from "@/components/ui/HeartIcon";

export default function NotFound() {
  return (
    <section className="grid min-h-svh place-items-center px-6 text-center">
      <div>
        <HeartIcon className="heartbeat mx-auto mb-6 h-20 w-20 text-accent" />
        <h1 className="mb-4 text-5xl">Tu t'es perdue ?</h1>
        <p className="mb-8 text-muted">Pas grave, je te retrouve toujours.</p>
        <Button to="/">Revenir à l'accueil</Button>
      </div>
    </section>
  );
}
