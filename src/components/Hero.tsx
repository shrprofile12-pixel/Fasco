import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import man from "../../public/image 2 28.png"
import brownMan from "../../public/image 227.png"
import girl from "../../public/images.png"
import image from "../../public/image.png"

const Hero = () => {
  return (
    <main className="w-full bg-white">
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-4 md:h-[570px] md:grid-cols-3">
        {/* Column 1: Left Image */}
        <div className="flex h-full items-end justify-center overflow-hidden rounded-xl bg-neutral-300">
          <Image
            src={man}
            alt="Men fashion"
            width={392}
            height={570}
            className="h-full w-full object-contain object-bottom"
          />
        </div>

        {/* Column 2: Center Content */}
        <div className="flex h-full flex-col items-center justify-between gap-4 text-center">
          <div className="w-full overflow-hidden rounded-lg bg-neutral-200">
            <Image
              src={girl}
              alt="Top collection"
              width={426}
              height={150}
              className="h-[150px] w-full object-cover object-top"
            />
          </div>

          <div>
            <h2 className="text-4xl font-semibold text-neutral-700 md:text-5xl">
              ULTIMATE
            </h2>
            <h1
              style={{ WebkitTextStroke: '1.5px #484848', color: 'transparent' }}
              className="text-6xl font-bold tracking-wider md:text-7xl"
            >
              SALE
            </h1>
            <p className="mt-2 text-xs tracking-[0.25em] text-neutral-600">
              NEW COLLECTION
            </p>

            <Button  className="mt-4 bg-black px-8 text-white">
              <Link href="/deals">SHOP NOW</Link>
            </Button>
          </div>

          <div className="w-full overflow-hidden rounded-lg bg-rose-300">
            <Image
              src={image}
              alt="Bottom collection"
              width={426}
              height={150}
              className="h-[150px] w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Column 3: Right Image */}
        <div className="flex h-full items-end justify-center overflow-hidden rounded-xl bg-neutral-200">
          <Image
            src={brownMan}
            alt="Men style"
            width={249}
            height={468}
            className="h-[90%] w-full object-contain object-bottom"
          />
        </div>
      </section>
    </main>
  )
}

export default Hero