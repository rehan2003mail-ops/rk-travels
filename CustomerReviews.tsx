export default function CustomerReviews() {
  const reviews = [
    {
      name: "Amit Sharma",
      place: "Delhi",
      review: "Amazing Char Dham experience. Everything was perfectly managed by The RK Travels.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Priya Verma",
      place: "Lucknow",
      review: "Professional service, comfortable hotels and very helpful staff.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Mohit Singh",
      place: "Jaipur",
      review: "Best travel company. Our Kedarnath trip was unforgettable.",
      rating: "⭐⭐⭐⭐⭐",
    },
  ];

  return (
    <section id="reviews" style={{
      backgroundColor: "#0b0b0b",
      padding: "80px 24px",
      width: "100%",
      boxSizing: "border-box"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{
            fontSize: "clamp(2rem, 3.5vw, 3rem)",
            fontWeight: "900",
            color: "#ffffff",
            margin: "0 0 12px 0",
            letterSpacing: "-0.5px"
          }}>
            What Our Customers Say
          </h2>
          <p style={{ fontSize: "14px", color: "#a1a1aa" }}>
            Trusted by thousands of happy travelers.
          </p>
        </div>

        {/* 3-Column Reviews Row Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "32px",
          width: "100%"
        }}>
          {reviews.map((item) => (
            <div
              key={item.name}
              style={{
                borderRadius: "20px",
                backgroundColor: "rgba(24,24,27,0.4)",
                border: "1px solid rgba(255,255,255,0.06)",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                boxSizing: "border-box"
              }}
            >
              {/* Star Ratings */}
              <div style={{ fontSize: "14px", color: "#eab308", letterSpacing: "2px", marginBottom: "16px" }}>
                {item.rating}
              </div>

              {/* Review Text */}
              <p style={{
                fontSize: "14px",
                color: "#e4e4e7",
                fontStyle: "italic",
                lineHeight: "1.6",
                margin: "0 0 24px 0",
                flexGrow: 1
              }}>
                "{item.review}"
              </p>

              {/* Reviewer Identity Footer Area */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "16px" }}>
                <h3 style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                  color: "#ffffff",
                  margin: "0 0 2px 0",
                  letterSpacing: "0.5px"
                }}>
                  {item.name}
                </h3>
                <p style={{ fontSize: "12px", color: "#71717a", margin: 0 }}>
                  {item.place}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
