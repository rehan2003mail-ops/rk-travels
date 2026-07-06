import Image from "next/image";

const packages = [
  { name: "Punjab", image: "/images/punjab.jpg.avif", days: "4 Days", price: "₹9,999" },
  { name: "Rajasthan", image: "/images/rajasthan.jpg.avif", days: "5 Days", price: "₹12,999" },
  { name: "Himachal", image: "/images/himachal.jpg.webp", days: "5 Days", price: "₹10,999" },
  { name: "Uttarakhand", image: "/images/uttarakhand.jpg.avif", days: "5 Days", price: "₹11,999" },
  { name: "Delhi", image: "/images/delhi.jpg.avif", days: "2 Days", price: "₹5,999" },
  { name: "Agra", image: "/images/agra.jpg.avif", days: "2 Days", price: "₹6,999" },
  { name: "Ayodhya", image: "/images/ayodhya.jpg.avif", days: "3 Days", price: "₹11,999" },
  { name: "Varanasi", image: "/images/varanasi.jpg.webp", days: "3 Days", price: "₹12,999" },
  { name: "Bihar", image: "/images/Bihar.jpg.avif", days: "4 Days", price: "₹11,999" },
  { name: "Prem Mandir", image: "/images/prem-mandir.jpg.avif", days: "2 Days", price: "₹5,999" },
  { name: "Ujjain", image: "/images/ujjain.jpg.avif", days: "3 Days", price: "₹11,999" },
];

export default function FeaturedPackages() {
  const phone = "917982523049";

  return (
    <section id="packages" style={{
      backgroundColor: "#000000",
      padding: "80px 24px",
      width: "100%",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      boxSizing: "border-box"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Section Heading */}
        <h2 style={{
          fontSize: "clamp(2rem, 3.5vw, 3rem)",
          fontWeight: "900",
          color: "#ffffff",
          textAlign: "center",
          margin: "0 0 48px 0",
          letterSpacing: "-0.5px"
        }}>
          Popular Destinations
        </h2>

        {/* Safe Matrix Grid System */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "32px",
          width: "100%"
        }}>
          {packages.map((item) => {
            // ✨ Har destination ke hisab se automatic WhatsApp chat message text
            const customMessage = encodeURIComponent(
              `Hello The RK Travels, I want to explore and book the "${item.name}" tour package (${item.days} for ${item.price}). Please share the itinerary.`
            );

            return (
              <div
                key={item.name}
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
                {/* Image Frame Area */}
                <div style={{ position: "relative", width: "100%", height: "240px", backgroundColor: "#050505" }}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    style={{ objectFit: "cover" }}
                    unoptimized
                  />
                  {/* Subtle fade at the bottom of the card image */}
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(24,24,27,1) 0%, rgba(0,0,0,0) 40%)" }} />
                </div>

                {/* Details Content Area */}
                <div style={{ padding: "24px", display: "flex", flexDirection: "column", flexGrow: 1, marginTop: "-10px", position: "relative", zIndex: 2 }}>
                  <h3 style={{ fontSize: "24px", fontWeight: "bold", color: "#eab308", margin: "0 0 4px 0" }}>
                    {item.name}
                  </h3>
                  
                  <p style={{ fontSize: "14px", color: "#d4d4d8", margin: "0 0 12px 0", fontWeight: "500" }}>
                    ⏱️ {item.days}
                  </p>
                  
                  <p style={{ fontSize: "28px", fontWeight: "900", color: "#ffffff", margin: "0 0 20px 0" }}>
                    {item.price}
                  </p>
                  
                  {/* Connected WhatsApp Link Button */}
                  <a
                    href={`https://wa.me{phone}?text=${customMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      marginTop: "auto",
                      width: "100%",
                      borderRadius: "9999px",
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
                    Explore Tour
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
