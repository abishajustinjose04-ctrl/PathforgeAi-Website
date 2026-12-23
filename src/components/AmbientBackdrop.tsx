const SPARKLES = [
  { top: '9%', left: '8%', size: 3, delay: '0s' },
  { top: '16%', left: '82%', size: 2.5, delay: '1.2s' },
  { top: '28%', left: '48%', size: 2, delay: '2.5s' },
  { top: '41%', left: '12%', size: 2.5, delay: '0.8s' },
  { top: '54%', left: '91%', size: 3, delay: '1.9s' },
  { top: '69%', left: '22%', size: 2, delay: '3.1s' },
  { top: '81%', left: '78%', size: 2.5, delay: '0.5s' },
  { top: '92%', left: '44%', size: 2, delay: '2.2s' },
];

export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="ambient-drift-1 absolute -top-44 -left-32 h-[540px] w-[540px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(196,181,253,0.34) 0%, rgba(241,237,255,0.18) 50%, rgba(250,249,255,0) 78%)',
        }}
      />
      <div
        className="ambient-drift-2 absolute top-[34%] -right-40 h-[620px] w-[620px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(167,139,250,0.22) 0%, rgba(235,229,255,0.15) 48%, rgba(250,249,255,0) 76%)',
        }}
      />
      <div
        className="ambient-drift-1 absolute bottom-[-160px] left-[22%] h-[500px] w-[680px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(196,181,253,0.25) 0%, rgba(241,237,255,0.12) 52%, rgba(250,249,255,0) 80%)',
        }}
      />

      {SPARKLES.map((s, idx) => (
        <span
          key={idx}
          className="twinkle-dot absolute rounded-full bg-[#A78BFA]/55"
          style={{
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}
