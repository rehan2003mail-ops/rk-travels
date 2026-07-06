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
    <section id="why-choose-us" style={{
      backgroundColor: "#000000",
      padding: "80px 24px",
      width: "100%",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      boxSizing: "border-box"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Header Text */}
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <h2 style={{
            fontSize: "clamp(2rem, 3.5vw, 3rem)",
            fontWeight: "900",
            color: "#ffffff",
            margin: "0 0 16px 0",
            letterSpacing: "-0.5px"
          }}>
            Why Choose The RK Travels?
          </h2>
          <p style={{ fontSize: "14px", color: "#a1a1aa", maxWidth: "500px", margin: "0 auto", lineHeight: "1.6" }}>
            Your trusted travel partner for spiritual and holiday destinations across India.
          </p>
        </div>

        {/* Responsive Grid Matrix for Features */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "24px",
          width: "100%"
        }}>
          {features.map((item) => (
            <div
              key={item.title}
              style={{
                borderRadius: "20px",
                border: "1px solid rgba(255,255,255,0.08)",
                backgroundColor: "rgba(24,24,27,0.4)",
                backdropFilter: "blur(4px)",
                padding: "32px 24px",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                height: "100%",
                boxSizing: "border-box"
              }}
            >
              <div style={{ fontSize: "44px", marginBottom: "20px" }}>{item.icon}</div>

              <h3 style={{
                fontSize: "18px",
                fontWeight: "bold",
                color: "#eab308",
                margin: "0 0 12px 0",
                letterSpacing: "0.5px"
              }}>
                {item.title}
              </h3>

              <p style={{
                fontSize: "13px",
                color: "#d4d4d8",
                lineHeight: "1.6",
                margin: 0
              }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
