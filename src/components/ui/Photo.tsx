import { useState } from "react";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

// Photo en fond (object-cover). Si le fichier n'existe pas encore :
// un dégradé rose avec « ta photo ici », pour que le site reste joli.
export function Photo({ src, alt = "", className }: { src?: string; alt?: string; className?: string }) {
  const [failed, setFailed] = useState(!src);
  return (
    <div className={cn("photo-fallback relative overflow-hidden", className)}>
      {!failed && src && (
        <img src={asset(src)} alt={alt} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      )}
      {failed && (
        <span className="absolute inset-0 grid place-items-center font-hand text-xl text-white/85">ta photo ici</span>
      )}
    </div>
  );
}
