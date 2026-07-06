export default function WhyChooseUs() {
  const features = [
    {
      title: "Trusted Travel Partner",
      desc: "Thousands of happy travelers trust The RK Travels for safe and memorable journeys.",
      icon: "🛡️",
    },
    {
      title: "Best Price Guarantee",
      desc: "Affordable packages with premium service and no hidden charges.",
      icon: "💰",
    },
    {
      title: "24×7 Customer Support",
      desc: "Our team is available anytime before, during and after your trip.",
      icon: "📞",
    },
    {
      title: "Comfortable Transport",
      desc: "Clean vehicles, experienced drivers and comfortable travel experience.",
      icon: "🚌",
    },
  ];

  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-4xl font-bold text-white">
          Why Choose The RK Travels?
        </h2>

        <p className="mb-14 text-center text-gray-400">
          Your trusted travel partner for spiritual and holiday destinations across India.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-zinc-900 p-8 text-center transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-5 text-5xl">{item.icon}</div>

              <h3 className="mb-3 text-xl font-bold text-yellow-400">
                {item.title}
              </h3>

              <p className="text-gray-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}