import Image from "next/image";

const packages = [
  {
    name: "Punjab",
    image: "/images/punjab.jpg.avif",
    days: "4 Days",
    price: "₹9,999",
  },
  {
    name: "Rajasthan",
    image: "/images/rajasthan.jpg.avif",
    days: "5 Days",
    price: "₹12,999",
  },
  {
    name: "Himachal",
    image: "/images/himachal.jpg.webp",
    days: "5 Days",
    price: "₹10,999",
  },
  {
    name: "Uttarakhand",
    image: "/images/uttarakhand.jpg.avif",
    days: "5 Days",
    price: "₹11,999",
  },
  {
    name: "Delhi",
    image: "/images/delhi.jpg.avif",
    days: "2 Days",
    price: "₹5,999",
  },
  {
    name: "Agra",
    image: "/images/agra.jpg.avif",
    days: "2 Days",
    price: "₹6,999",
  },
  {
    name: "Ayodhya",
    image: "/images/ayodhya.jpg.avif",
    days: "3 Days",
    price: "₹11,999",
  },
  {
    name: "Varanasi",
    image: "/images/varanasi.jpg.webp",
    days: "3 Days",
    price: "₹12,999",
  },
  {
    name: "Bihar",
    image: "/images/Bihar.jpg.avif",
    days: "4 Days",
    price: "₹11,999",
  },
  {
    name: "Prem Mandir",
    image: "/images/prem-mandir.jpg.avif",
    days: "2 Days",
    price: "₹5,999",
  },
  {
    name: "Ujjain",
    image: "/images/ujjain.jpg.avif",
    days: "3 Days",
    price: "₹11,999",
  },
];

export default function FeaturedPackages() {
  return (
    <section id="packages" className="bg-black py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-10 text-center text-4xl font-bold text-white">
          Popular Destinations
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((item) => (
            <div
              key={item.name}
              className="overflow-hidden rounded-2xl bg-zinc-900 shadow-lg"
            >
              <div className="relative h-64">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-yellow-400">
                  {item.name}
                </h3>

                <p className="mt-2 text-gray-300">{item.days}</p>

                <p className="mt-3 text-3xl font-bold text-white">
                  {item.price}
                </p>

                <button className="mt-5 w-full rounded-full bg-yellow-400 py-3 font-bold text-black hover:bg-yellow-500">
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