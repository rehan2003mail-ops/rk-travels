import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative mt-20 min-h-[calc(100vh-80px)] overflow-hidden border-b border-white/10">
      <Image
        src="/images/hero.jpg"
        alt="The RK Travels Premium Cab Service"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/75" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.14),transparent_34%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black via-black/80 to-transparent" />

      <div className="relative z-10 flex min-h-[calc(100vh-80px)] items-center justify-center px-6 py-16 text-center">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-7 flex items-center justify-center gap-5 text-yellow-400">
            <span className="hidden text-lg tracking-widest sm:block">★★★★★</span>

            <p className="text-xs font-extrabold uppercase tracking-[8px]">
              The RK Travels
            </p>

            <span className="hidden text-lg tracking-widest sm:block">★★★★★</span>
          </div>

          <h1 className="mx-auto max-w-5xl text-center text-5xl font-extrabold leading-[1.05] text-white md:text-6xl lg:text-7xl">
            Premium Cab Service
            <span className="block text-yellow-400">
              Across India
            </span>
          </h1>

          <div className="mx-auto my-7 flex max-w-xs items-center justify-center gap-3">
            <span className="h-px flex-1 bg-yellow-400/70" />
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-yellow-400/70 text-yellow-400">
              🚕
            </span>
            <span className="h-px flex-1 bg-yellow-400/70" />
          </div>

          <p className="mx-auto max-w-2xl text-center text-base leading-8 text-gray-200 md:text-lg">
            Reliable commercial vehicles for local rides, airport transfers,
            outstation trips and tour travel.
            <br className="hidden md:block" />
            Book Dzire, Ertiga, Innova Crysta and Tempo Traveller with experienced drivers.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
            <a
              href="#fleet"
              className="inline-flex items-center justify-center rounded-xl bg-yellow-400 px-9 py-4 font-bold text-black shadow-lg shadow-yellow-500/20 transition hover:-translate-y-1 hover:bg-yellow-300"
            >
              🚕 Book a Cab
            </a>

            <a
              href="#packages"
              className="inline-flex items-center justify-center rounded-xl border border-yellow-400 px-9 py-4 font-bold text-yellow-400 transition hover:-translate-y-1 hover:bg-yellow-400 hover:text-black"
            >
              📍 Explore Tours
            </a>
          </div>

          <div className="mx-auto mt-9 grid max-w-3xl gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-black/45 px-6 py-4 backdrop-blur-md">
              <div className="text-2xl text-yellow-400">🎧</div>
              <p className="mt-2 font-bold text-white">24×7 Support</p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-black/45 px-6 py-4 backdrop-blur-md">
              <div className="text-2xl text-yellow-400">🚘</div>
              <p className="mt-2 font-bold text-white">Commercial Vehicles</p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-black/45 px-6 py-4 backdrop-blur-md">
              <div className="text-2xl text-yellow-400">📍</div>
              <p className="mt-2 font-bold text-white">Local & Outstation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}