interface BadgeProps {
  priority: "HIGH" | "MEDIUM" | "LOW";
  children: React.ReactNode;
}

export function Badge({ priority, children }: BadgeProps) {
  const baseClass = "px-3 py-1 rounded-full text-sm font-medium";
  const colorClass = {
    HIGH: "bg-red-100 text-red-800",
    MEDIUM: "bg-yellow-100 text-yellow-800",
    LOW: "bg-green-100 text-green-800",
  }[priority];

  return <span className={`${baseClass} ${colorClass}`}>{children}</span>;
}
