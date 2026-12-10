// Architectural atelier backdrop: deep matte canvas, warm champagne top-light
// falloff, whisper-quiet architectural grid, and fine print-like film grain.
export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-base">
      <div className="studio-light absolute inset-0" />
      <div className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_8%,black_12%,transparent_76%)]" />
      <div className="studio-grain absolute inset-0" />
    </div>
  )
}
