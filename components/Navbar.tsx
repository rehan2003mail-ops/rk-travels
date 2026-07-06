export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <div>
          <h1 className="text-2xl font-extrabold tracking-wide text-yellow-400 md:text-3xl">
            THE RK TRAVELS
          </h1>
          <p className="text-sm text-gray-300">
            Cabs • Tours • 24×7
          </p>
        </div>

        <nav className="hidden items-center gap-10 text-sm font-semibold text-white md:flex">
          <a className="border-b-2 border-yellow-400 pb-2 text-yellow-400" href="#">
            Home
          </a>
          <a className="pb-2 transition hover:text-yellow-400" href="#fleet">
            Fleet
          </a>
          <a className="pb-2 transition hover:text-yellow-400" href="#packages">
            Packages
          </a>
          <a className="pb-2 transition hover:text-yellow-400" href="#reviews">
            Reviews
          </a>
          <a className="pb-2 transition hover:text-yellow-400" href="#contact">
            Contact
          </a>
        </nav>

        <a
          href="https://wa.me/917982523049"
          target="_blank"
          className="rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-black transition hover:bg-yellow-300"
        >
          Book Now →
        </a>
      </div>
    </header>
  );
}