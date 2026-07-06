const fleet = [
  {
    name: "Maruti Dzire",
    seats: "4+1 Seater",
    bestFor: "Airport, local & one-way trips",
  },
  {
    name: "Maruti Ertiga",
    seats: "6+1 Seater",
    bestFor: "Family trips & outstation rides",
  },
  {
    name: "Innova Crysta",
    seats: "6–7 Seater",
    bestFor: "Premium family & corporate travel",
  },
  {
    name: "Tempo Traveller",
    seats: "12–17 Seater",
    bestFor: "Group tours, weddings & pilgrimages",
  },
];

export default function FleetSection() {
  return (
    <section id="fleet" className="bg-black py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-yellow-400">
            Commercial Vehicles
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            Our Fleet
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-gray-400">
            Clean, comfortable and ready-to-book vehicles for local, outstation,
            family and group travel.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {fleet.map((car) => (
            <div
              key={car.name}
              className="rounded-3xl border border-yellow-500/15 bg-zinc-950 p-6 transition hover:-translate-y-1 hover:border-yellow-400/60"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400/10 text-3xl">
                🚘
              </div>

              <h3 className="text-xl font-bold text-white">{car.name}</h3>

              <p className="mt-2 font-semibold text-yellow-400">
                {car.seats}
              </p>

              <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                {car.bestFor}
              </p>

              <a
                href="https://wa.me/917982523049"
                target="_blank"
                className="mt-6 block rounded-full bg-yellow-400 py-3 text-center font-bold text-black hover:bg-yellow-300"
              >
                Book This Car
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}