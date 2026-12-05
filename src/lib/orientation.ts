// Inclinaison du téléphone (gyroscope). Sur iPhone, il faut demander la permission
// pendant un clic : on le fait sur l'écran d'entrée.
type OrientationPermission = { requestPermission?: () => Promise<"granted" | "denied"> };

export function requestTiltPermission() {
  const D = (window as unknown as { DeviceOrientationEvent?: OrientationPermission }).DeviceOrientationEvent;
  if (typeof D?.requestPermission === "function") void D.requestPermission().catch(() => {});
}
