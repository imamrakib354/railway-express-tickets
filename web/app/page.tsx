import { Hero } from "@/components/site/hero"
import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
      </main>
      <Footer />
    </>
  )
}
