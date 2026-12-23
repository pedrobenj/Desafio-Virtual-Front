interface RunnerIconProps {
  className?: string;
}

export function RunnerIcon({ className }: RunnerIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14.5 4.5a1.6 1.6 0 1 0 .01 0M7 10l4-2.5 3 2.5-2.5 4 3 2.5-1 4.5M11.5 14L9 17.5H5M14 10l2 2h3" />
    </svg>
  );
}
