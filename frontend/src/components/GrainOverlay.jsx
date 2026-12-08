// Persistent 4% opacity film/concrete grain texture overlay across the viewport.
export default function GrainOverlay() {
  const noiseSvg = encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='200' height='200' filter='url(%23n)' opacity='1'/></svg>"
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none opacity-[0.04]"
      style={{
        backgroundImage: `url("data:image/svg+xml,${noiseSvg}")`,
        backgroundRepeat: 'repeat',
      }}
    />
  );
}
