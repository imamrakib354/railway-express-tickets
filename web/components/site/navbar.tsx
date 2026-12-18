"use client"

import { useState } from "react"
import { Menu } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { Brand } from "@/components/site/brand"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const NAVIGATION = ["Home", "Find Trains"] as const

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const reduceMotion = useReducedMotion()

  return (
    <header className="sticky top-0 z-40 border-b border-primary/5 bg-background">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-accent p-3 text-primary focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-21 max-w-[1440px] items-center justify-between gap-6 px-5 sm:h-24 sm:px-8 lg:px-12 xl:gap-12">
        <Brand />

        <nav
          aria-label="Main navigation"
          className="hidden h-full items-center gap-7 md:flex xl:gap-10"
          onMouseLeave={() => setHovered(null)}
        >
          {NAVIGATION.map((label) => (
            <button
              key={label}
              type="button"
              aria-disabled="true"
              onMouseEnter={() => setHovered(label)}
              className="relative flex h-full items-center rounded-sm px-1 text-[15px] font-medium text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
            >
              {label}
              {(hovered ?? "Home") === label ? (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute right-0 bottom-5 left-0 h-[3px] rounded-full bg-accent"
                  transition={{
                    duration: reduceMotion ? 0 : 0.22,
                    ease: "easeOut",
                  }}
                />
              ) : null}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <motion.div
            whileHover={reduceMotion ? undefined : { y: -1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          >
            <button
              type="button"
              aria-disabled="true"
              className={buttonVariants({
                variant: "outline",
                className:
                  "h-11 rounded-xl border-primary/70 bg-transparent px-5 text-sm font-semibold text-primary hover:bg-primary/5",
              })}
            >
              Sign In
            </button>
          </motion.div>
          <motion.div
            whileHover={reduceMotion ? undefined : { y: -1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          >
            <button
              type="button"
              aria-disabled="true"
              className={buttonVariants({
                className:
                  "h-11 rounded-xl px-5 text-sm font-semibold shadow-sm hover:bg-secondary",
              })}
            >
              Create Account
            </button>
          </motion.div>
        </div>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-xl border-primary/15 md:hidden"
              />
            }
            aria-label="Open navigation"
          >
            <Menu className="size-5" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent className="w-[min(90vw,22rem)] border-l-primary/10 bg-background p-3">
            <SheetHeader className="pt-10">
              <SheetTitle className="text-2xl font-bold tracking-tight text-primary">
                RailBuddy
              </SheetTitle>
              <SheetDescription>Your journey, made simpler.</SheetDescription>
            </SheetHeader>
            <motion.nav
              aria-label="Mobile navigation"
              className="space-y-2 px-4"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: reduceMotion ? 0 : 0.05 },
                },
              }}
            >
              {[...NAVIGATION, "Sign In", "Create Account"].map((label) => (
                <motion.div
                  key={label}
                  variants={{
                    hidden: {
                      opacity: reduceMotion ? 1 : 0,
                      x: reduceMotion ? 0 : 10,
                    },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  <button
                    type="button"
                    aria-disabled="true"
                    className={
                      label === "Create Account"
                        ? "mt-4 flex min-h-12 w-full items-center justify-center rounded-xl bg-primary px-4 font-semibold text-white"
                        : "flex min-h-12 w-full items-center rounded-lg px-2 text-base font-medium text-primary transition-colors hover:bg-primary/5"
                    }
                  >
                    {label}
                  </button>
                </motion.div>
              ))}
            </motion.nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
