export default function CustomerReviews() {
  const reviews = [
    {
      name: "Amit Sharma",
      place: "Delhi",
      review:
        "Amazing Char Dham experience. Everything was perfectly managed by The RK Travels.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Priya Verma",
      place: "Lucknow",
      review:
        "Professional service, comfortable hotels and very helpful staff.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Mohit Singh",
      place: "Jaipur",
      review:
        "Best travel company. Our Kedarnath trip was unforgettable.",
      rating: "⭐⭐⭐⭐⭐",
    },
  ];

  return (
    <section className="bg-zinc-950 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-4xl font-bold text-white">
          What Our Customers Say
        </h2>

        <p className="mb-12 text-center text-gray-400">
          Trusted by thousands of happy travelers.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl bg-zinc-900 p-8 shadow-lg transition hover:-translate-y-2"
            >
              <p className="text-yellow-400 text-xl">
                {item.rating}
              </p>

              <p className="mt-4 text-gray-300 italic">
                "{item.review}"
              </p>

              <h3 className="mt-6 text-xl font-bold text-white">
                {item.name}
              </h3>

              <p className="text-gray-400">{item.place}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}