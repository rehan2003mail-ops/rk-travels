import Image from "next/image";

const destinations = [
  {
    name: "Punjab",
    image: "/images/punjab.jpg",
    days: "4 Days",
    price: "₹14,999",
  },
  {
    name: "Rajasthan",
    image: "/images/rajasthan.jpg",
    days: "6 Days",
    price: "₹19,999",
  },
  {
    name: "Himachal",
    image: "/images/himachal.jpg",
    days: "6 Days",
    price: "₹18,999",
  },
  {
    name: "Uttarakhand",
    image: "/images/uttarakhand.jpg",
    days: "7 Days",
    price: "₹21,999",
  },
  {
    name: "Delhi",
    image: "/images/delhi.jpg",
    days: "2 Days",
    price: "₹7,999",
  },
  {
    name: "Agra",
    image: "/images/agra.jpg",
    days: "2 Days",
    price: "₹8,999",
  },
  {
    name: "Ayodhya",
    image: "/images/ayodhya.jpg",
    days: "3 Days",
    price: "₹11,999",
  },
  {
    name: "Varanasi",
    image: "/images/varanasi.jpg",
    days: "3 Days",
    price: "₹12,999",
  },
  {
    name: "Ujjain",
    image: "/images/ujjain.jpg",
    days: "3 Days",
    price: "₹11,999",
  },
  {
    name: "Prem Mandir",
    image: "/images/prem-mandir.jpg",
    days: "2 Days",
    price: "₹8,999",
  },
];

export default function DestinationSection() {
  return (
    <section className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-5xl font-bold text-white">
          Popular Destinations
        </h2>

        <p className="mb-16 text-center text-gray-400">
          Explore India's most beautiful spiritual and holiday destinations.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((item) => (
            <div
              key={item.name}
              className="overflow-hidden rounded-3xl border border-yellow-500/20 bg-zinc-900 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-500/20"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition duration-500 hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-yellow-400">
                  {item.name}
                </h3>

                <p className="mt-3 text-gray-300">
                  {item.days}
                </p>

                <p className="mt-2 text-3xl font-bold text-white">
                  {item.price}
                </p>

                <button className="mt-6 w-full rounded-full bg-yellow-400 py-3 font-bold text-black transition hover:bg-yellow-300">
                  Explore Tour
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}