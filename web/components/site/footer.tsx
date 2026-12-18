import { Brand } from "@/components/site/brand"

const linkClass =
  "w-fit rounded-sm text-sm text-white/80 underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-[1440px] px-6 pt-12 sm:px-10 sm:pt-14 lg:px-16">
        <div className="grid gap-10 pb-11 sm:grid-cols-[1.5fr_1fr_1fr] sm:gap-8 sm:pb-14">
          <div>
            <Brand inverse />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
              Your journey, made simpler.
              <br />
              Discover Bangladesh, one train ride at a time.
            </p>
          </div>
          <nav aria-labelledby="footer-explore" className="space-y-4">
            <h2
              id="footer-explore"
              className="text-base font-semibold text-accent"
            >
              Explore
            </h2>
            <ul className="space-y-3">
              <li>
                <button
                  type="button"
                  aria-disabled="true"
                  className={linkClass}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-disabled="true"
                  className={linkClass}
                >
                  Find Trains
                </button>
              </li>
            </ul>
          </nav>
          <nav
            aria-labelledby="footer-account"
            className="space-y-4 sm:border-l sm:border-white/20 sm:pl-8"
          >
            <h2
              id="footer-account"
              className="text-base font-semibold text-accent"
            >
              Account
            </h2>
            <ul className="space-y-3">
              <li>
                <button
                  type="button"
                  aria-disabled="true"
                  className={linkClass}
                >
                  Sign In
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-disabled="true"
                  className={linkClass}
                >
                  Create Account
                </button>
              </li>
            </ul>
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-white/20 py-6 text-xs text-white/65 sm:flex-row">
          <p>© {new Date().getFullYear()} RailBuddy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
