import Image from "next/image";

const tours = [
  { name: "7 Days Char Dham Yatra", image: "/images/hero.jpg", price: "Starting ₹24,999" },
  { name: "10 Days Char Dham Yatra", image: "/images/hero.jpg", price: "Starting ₹29,999" },
  { name: "Kedarnath Yatra", image: "/images/hero.jpg", price: "Starting ₹8,999" },
  { name: "Do Dham Yatra", image: "/images/hero.jpg", price: "Starting ₹18,999" },
  { name: "Kashmir Tour", image: "/images/hero.jpg", price: "Starting ₹14,999" },
  { name: "International Tour", image: "/images/hero.jpg", price: "Best Price" },
];

export default function PremiumPackages() {
  const phone = "917982523049";

  return (
    <section id="premium-packages" style={{
      backgroundColor: "#0b0b0b",
      padding: "80px 24px",
      width: "100%",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      boxSizing: "border-box"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        <h2 style={{
          fontSize: "clamp(2rem, 3.5vw, 3rem)",
          fontWeight: "900",
          color: "#ffffff",
          textAlign: "center",
          margin: "0 0 48px 0",
          letterSpacing: "-0.5px"
        }}>
          Premium Tour Packages
        </h2>

        {/* 3-Column Native Stable Layout Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "32px",
          width: "100%"
        }}>
          {tours.map((tour) => {
            const customMessage = encodeURIComponent(
              `Hello The RK Travels, I am interested in booking the "${tour.name}" package (${tour.price}). Please provide more details.`
            );

            return (
              <div
                key={tour.name}
                style={{
                  overflow: "hidden",
                  borderRadius: "20px",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backgroundColor: "rgba(24,24,27,0.4)",
                  backdropFilter: "blur(4px)",
                  display: "flex",
                  flexDirection: "column",
                  height: "100%"
                }}
              >
                <div style={{ position: "relative", width: "100%", height: "240px", backgroundColor: "#050505" }}>
                  <Image 
                    src={tour.image} 
                    alt={tour.name} 
                    fill 
                    style={{ objectFit: "cover" }} 
                    unoptimized 
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(24,24,27,1) 0%, rgba(0,0,0,0) 40%)" }} />
                </div>

                <div style={{ padding: "24px", display: "flex", flexDirection: "column", flexGrow: 1, marginTop: "-10px", position: "relative", zIndex: 2 }}>
                  <h3 style={{ fontSize: "22px", fontWeight: "bold", color: "#eab308", margin: "0 0 12px 0" }}>
                    {tour.name}
                  </h3>
                  
                  <p style={{ fontSize: "26px", fontWeight: "900", color: "#ffffff", margin: "0 0 24px 0" }}>
                    {tour.price}
                  </p>
                  
                  <a
                    href={`https://wa.me{phone}?text=${customMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      marginTop: "auto",
                      width: "100%",
                      borderRadius: "12px",
                      backgroundColor: "#eab308",
                      padding: "14px 0",
                      fontSize: "14px",
                      fontWeight: "bold",
                      color: "#000000",
                      textDecoration: "none",
                      textAlign: "center",
                      display: "block",
                      boxShadow: "0 4px 12px rgba(234,179,8,0.15)"
                    }}
                  >
                    Book via WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
