"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "motion/react"

import heroImage from "@/public/images/Homepage background.png"
import { TrainSearchForm } from "@/components/site/train-search-form"

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-[1440px] px-4 pt-3 pb-16 sm:px-6 sm:pt-5 sm:pb-20 lg:px-10"
    >
      <div className="relative isolate flex min-h-[490px] items-center overflow-hidden rounded-[24px] bg-primary px-6 pt-14 pb-28 sm:min-h-[560px] sm:px-10 md:min-h-[600px] lg:px-14 lg:pt-20 lg:pb-32 xl:min-h-[640px]">
        <motion.div
          className="absolute inset-0 -z-20"
          initial={false}
          animate={{ scale: reduceMotion ? 1 : [1.035, 1] }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        >
          <Image
            src={heroImage}
            alt="Passenger train travelling through green fields in Bangladesh at sunset"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1440px) 1360px, (min-width: 1024px) calc(100vw - 80px), calc(100vw - 32px)"
            className="object-cover object-[64%_center] sm:object-center"
          />
        </motion.div>
        {/* A directional shade keeps the photo visible while protecting text contrast. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-[#071b28]/85 via-[#071b28]/40 to-[#071b28]/5 sm:from-[#071b28]/75 sm:via-[#071b28]/20"
        />

        <div className="max-w-[620px]">
          <h1
            id="hero-heading"
            className="text-[clamp(2.5rem,5.3vw,4.75rem)] leading-[1.08] font-bold tracking-[-0.045em] text-white"
          >
            <motion.span
              className="block"
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 16,
              }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              Your next journey
            </motion.span>{" "}
            <motion.span
              className="mt-1 block text-accent"
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 16,
              }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
            >
              starts here.
            </motion.span>
          </h1>
          <motion.p
            className="mt-6 max-w-[390px] text-base leading-relaxed font-medium text-white/95 sm:text-xl"
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 12,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Find your train, choose your date,
            <br className="hidden sm:block" /> and make the journey yours.
          </motion.p>
        </div>
      </div>

      <motion.div
        className="relative z-10 mx-3 -mt-16 sm:mx-6 sm:-mt-17 lg:mx-10"
        initial={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        <TrainSearchForm />
      </motion.div>
    </section>
  )
}
