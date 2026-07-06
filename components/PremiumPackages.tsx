import Image from "next/image";

const tours = [
  {
    name: "7 Days Char Dham Yatra",
    image: "/images/hero.jpg",
    price: "Starting ₹24,999",
  },
  {
    name: "10 Days Char Dham Yatra",
    image: "/images/hero.jpg",
    price: "Starting ₹29,999",
  },
  {
    name: "Kedarnath Yatra",
    image: "/images/uttarakhand.jpg.avif",
    price: "Starting ₹8,999",
  },
  {
    name: "Do Dham Yatra",
    image: "/images/uttarakhand.jpg.avif",
    price: "Starting ₹18,999",
  },
  {
    name: "Kashmir Tour",
    image: "/images/himachal.jpg.webp",
    price: "Starting ₹14,999",
  },
  {
    name: "International Tour",
    image: "/images/punjab.jpg.avif",
    price: "Best Price",
  },
];

export default function PremiumPackages() {
  return (
    <section className="bg-zinc-950 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-4xl font-bold text-white">
          Premium Tour Packages
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <div
              key={tour.name}
              className="overflow-hidden rounded-2xl bg-zinc-900 shadow-xl transition hover:scale-105"
            >
              <div className="relative h-64">
                <Image
                  src={tour.image}
                  alt={tour.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-yellow-400">
                  {tour.name}
                </h3>

                <p className="mt-4 text-3xl font-bold text-white">
                  {tour.price}
                </p>

                <button className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-bold text-white hover:bg-blue-700">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}