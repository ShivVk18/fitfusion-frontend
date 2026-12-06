import Link from "next/link";
import { Activity, Dumbbell, Sparkles, Utensils } from "lucide-react";

const actions = [
  { label: "Live Workout", href: "/workouts/active", icon: Dumbbell },
  { label: "Log Nutrition", href: "/nutrition", icon: Utensils },
  { label: "Log Recovery", href: "/recovery", icon: Activity },
  { label: "Ask AI Coach", href: "/ai-coach", icon: Sparkles },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <Link
            key={action.href}
            href={action.href}
            className="flex items-center gap-2.5 rounded-xl border border-[#E8E9E3] bg-white px-4 py-3 text-xs font-medium text-[#171916] transition-colors hover:border-[#171916]/30 hover:bg-[#F7F7F3]"
          >
            <Icon className="h-4 w-4 text-[#777A73]" strokeWidth={1.75} />
            <span>{action.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
