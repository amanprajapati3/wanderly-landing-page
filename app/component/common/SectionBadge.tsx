interface SectionBadgeProps {
  label: string;
  /** Show a line on both sides (used by "Top Destinations") */
  both?: boolean;
  className?: string;
}

export default function SectionBadge({
  label,
  both = false,
  className = "",
}: SectionBadgeProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="h-0.5 w-6 bg-orange-500" />
      <span className="text-[16px] font-bold uppercase tracking-wider text-orange-500">
        {label}
      </span>
      {both && <span className="h-0.5 w-6 bg-orange-600" />}
    </div>
  );
}