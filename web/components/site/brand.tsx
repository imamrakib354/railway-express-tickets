import { TrainFront } from "lucide-react"

import { cn } from "@/lib/utils"

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4",
        inverse ? "text-white" : "text-primary"
      )}
    >
      <span
        className={cn(
          "flex size-11 items-center justify-center rounded-xl text-accent",
          inverse ? "bg-white/5" : "bg-primary"
        )}
      >
        <TrainFront className="size-7" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="text-[1.65rem] leading-none font-bold tracking-[-0.055em]">
        RailBuddy
      </span>
    </div>
  )
}
