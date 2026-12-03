// L'enveloppe : 4 calques « frères » placés au centre de l'écran.
// Ils sont séparés pour que la lettre puisse passer ENTRE le fond (derrière)
// et la poche avant (devant) : c'est ce qui donne l'illusion qu'elle rentre dedans.
const box: React.CSSProperties = {
  position: "fixed",
  left: "50%",
  top: "58%",
  width: "var(--env-w)",
  height: "var(--env-h)",
  marginLeft: "calc(var(--env-w) / -2)",
  marginTop: "calc(var(--env-h) / -2)",
  opacity: 0,
  pointerEvents: "none",
  borderRadius: 6,
};

export function Envelope() {
  return (
    <div style={{ "--env-w": "min(360px, 82vw)", "--env-h": "calc(var(--env-w) * .62)" } as React.CSSProperties} className="contents">
      <div data-env style={{ ...box, zIndex: 1, background: "#b9506f" }} />
      <div
        data-env
        data-flap
        style={{ ...box, zIndex: 2, background: "linear-gradient(#d26b8a,#c25a7a)", clipPath: "polygon(0 0,100% 0,50% 62%)", transformOrigin: "50% 0", transform: "perspective(800px) rotateX(180deg)" }}
      />
      <div
        data-env
        style={{ ...box, zIndex: 4, background: "linear-gradient(160deg,#e4869f,#cf6584)", clipPath: "polygon(0 0,50% 52%,100% 0,100% 100%,0 100%)" }}
      />
      <div
        data-seal
        style={{
          ...box,
          zIndex: 6,
          width: 58,
          height: 58,
          marginLeft: -29,
          marginTop: -29,
          top: "calc(58% + var(--env-h) * .1)",
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          color: "#f3c7d2",
          fontSize: 24,
          background: "radial-gradient(circle at 35% 30%, #a3284f, #5d0f28 70%)",
          boxShadow: "0 6px 14px rgba(0,0,0,.35)",
          transform: "scale(0)",
        }}
      >
        ♥
      </div>
    </div>
  );
}
