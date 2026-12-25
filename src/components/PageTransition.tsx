interface PageTransitionProps {
  active: boolean;
  label: string;
}

export function PageTransition({ active, label }: PageTransitionProps) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="anim-page-curtain pointer-events-none fixed inset-0 z-50 bg-[#111110] flex items-center justify-center"
    >
      <span className="font-serif italic text-2xl sm:text-4xl text-[#F7F6F2] tracking-tight">
        {label}
      </span>
    </div>
  );
}
