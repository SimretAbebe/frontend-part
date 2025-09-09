export default function BackgroundFX() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Soft radial gradients */}
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full blur-3xl opacity-30 bg-gradient-to-br from-violet-400 to-indigo-400" />
      <div className="absolute top-40 -right-32 h-96 w-96 rounded-full blur-3xl opacity-30 bg-gradient-to-br from-fuchsia-400 to-violet-400" />
      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0)_0%,rgba(0,0,0,0.05)_100%)]" />
    </div>
  );
}
