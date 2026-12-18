"use client"

import { ArrowRight, ArrowRightLeft, CalendarDays, MapPin } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function TrainSearchForm() {
  const reduceMotion = useReducedMotion()

  return (
    <div
      id="journey-search"
      role="group"
      aria-labelledby="journey-search-heading"
      className="scroll-mt-28 overflow-hidden rounded-[20px] border border-primary/5 bg-white text-primary shadow-[0_16px_45px_-16px_rgba(20,36,51,0.3)]"
    >
      <h2 id="journey-search-heading" className="sr-only">
        Plan your journey
      </h2>

      <div className="grid gap-5 p-5 sm:grid-cols-[1fr_44px_1fr] sm:items-end sm:gap-4 sm:p-7 lg:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)_minmax(180px,0.95fr)_auto] lg:gap-4">
        <div className="min-w-0 space-y-2">
          <Label
            htmlFor="origin"
            className="text-sm font-semibold text-primary"
          >
            From
          </Label>
          <div className="relative">
            <MapPin
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-primary/55"
              aria-hidden="true"
            />
            <Input
              id="origin"
              placeholder="Departure station"
              autoComplete="off"
              className="h-14 rounded-xl border-primary/20 bg-white pl-10 text-primary shadow-none placeholder:text-primary/50 focus-visible:border-primary/50 focus-visible:ring-accent/45 md:text-base"
            />
          </div>
        </div>

        <div className="-my-3 flex justify-center sm:my-0 sm:pb-1.5">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Swap origin and destination"
            aria-disabled="true"
            className="size-11 rotate-90 rounded-xl border-transparent bg-background text-primary hover:bg-primary/10 sm:rotate-0"
          >
            <ArrowRightLeft className="size-5" aria-hidden="true" />
          </Button>
        </div>

        <div className="min-w-0 space-y-2">
          <Label
            htmlFor="destination"
            className="text-sm font-semibold text-primary"
          >
            To
          </Label>
          <div className="relative">
            <MapPin
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-primary/55"
              aria-hidden="true"
            />
            <Input
              id="destination"
              placeholder="Arrival station"
              autoComplete="off"
              className="h-14 rounded-xl border-primary/20 bg-white pl-10 text-primary shadow-none placeholder:text-primary/50 focus-visible:border-primary/50 focus-visible:ring-accent/45 md:text-base"
            />
          </div>
        </div>

        <div className="min-w-0 space-y-2 sm:col-span-2 lg:col-span-1 lg:border-l lg:border-primary/10 lg:pl-4">
          <Label
            htmlFor="departureDate"
            className="text-sm font-semibold text-primary"
          >
            Journey date
          </Label>
          <div className="relative">
            <CalendarDays
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-primary/55"
              aria-hidden="true"
            />
            <Input
              id="departureDate"
              type="date"
              className="h-14 min-w-0 rounded-xl border-primary/20 bg-white pl-10 text-primary [color-scheme:light] shadow-none focus-visible:border-primary/50 focus-visible:ring-accent/45 md:text-base"
            />
          </div>
        </div>

        <motion.div
          whileHover={reduceMotion ? undefined : { y: -2 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        >
          <Button
            type="button"
            aria-disabled="true"
            className="h-14 w-full rounded-xl bg-accent px-6 text-base font-bold text-primary hover:bg-[#eeb134] focus-visible:ring-primary"
          >
            Find Trains
            <ArrowRight className="ml-1 size-4" aria-hidden="true" />
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
