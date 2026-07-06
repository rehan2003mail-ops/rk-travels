import Image from "next/image";

const fleet = [
  { name: "Maruti Dzire", seats: "4+1 Seater", type: "Sedan", bestFor: "Airport, local & one-way trips", image: "/images/dzire.jpg", price: "Starting ₹11/km" },
  { name: "Maruti Ertiga", seats: "6+1 Seater", type: "SUV / MUV", bestFor: "Family trips & budget outstation", image: "/images/ertiga.jpg", price: "Starting ₹14/km" },
  { name: "Innova Crysta", seats: "7+1 Seater", type: "Premium SUV", bestFor: "Long journeys & premium comfort", image: "/images/innova.jpg", price: "Starting ₹18/km" },
  { name: "Tempo Traveller", seats: "12 to 26 Seater", type: "Luxury Van", bestFor: "Group tours & pilgrimage yatras", image: "/images/tempo.jpg", price: "Best Group Rates" }
];

export default function FleetSection() {
  const phone = "917982523049";

  return (
    <section id="fleet" style={{ backgroundColor: "#0b0b0b", padding: "80px 24px", width: "100%", borderBottom: "1px solid rgba(255,255,255,0.05)", boxSizing: "border-box" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Header Titles */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <p style={{ fontSize: "11px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "4px", color: "#eab308", marginBottom: "10px" }}>
            COMMERCIAL VEHICLES
          </p>
          <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: "900", color: "#fff", margin: "0 0 16px 0", letterSpacing: "-0.5px" }}>
            Our Fleet
          </h2>
          <p style={{ fontSize: "14px", color: "#a1a1aa", maxWidth: "450px", margin: "0 auto", lineHeight: "1.6" }}>
            Clean, comfortable and ready-to-book vehicles for local, outstation, family and corporate trips.
          </p>
        </div>

        {/* 4-Column Responsive Grid Layout Protections */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "32px",
          width: "100%"
        }}>
          {fleet.map((car) => {
            const customMessage = encodeURIComponent(
              `Hello The RK Travels, I want to enquire about booking a "${car.name}" (${car.seats}). Please share availability and rates.`
            );

            return (
              <div
                key={car.name}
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
                <div style={{ position: "relative", width: "100%", height: "180px", backgroundColor: "#050505", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ color: "#3f3f46", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <span style={{ fontSize: "36px", marginBottom: "4px" }}>🚕</span>
                    <span style={{ fontSize: "9px", fontWeight: "bold", letterSpacing: "1px", textTransform: "uppercase", opacity: 0.5 }}>Photo Pending</span>
                  </div>
                  
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    style={{ objectFit: "cover", objectPosition: "center" }}
                    unoptimized
                  />
                  
                  <span style={{ position: "absolute", left: "16px", top: "16px", borderRadius: "6px", backgroundColor: "#eab308", padding: "4px 10px", fontSize: "10px", fontWeight: "900", textTransform: "uppercase", color: "#000", letterSpacing: "0.5px" }}>
                    {car.type}
                  </span>
                </div>

                {/* Car Details Content Area */}
                <div style={{ padding: "24px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <h3 style={{ fontSize: "20px", fontWeight: "bold", color: "#fff", margin: "0 0 4px 0", tracking: "0.5px" }}>{car.name}</h3>
                  <p style={{ fontSize: "12px", color: "#eab308", fontWeight: "600", margin: "0 0 16px 0" }}>👥 {car.seats}</p>
                  
                  <p style={{ fontSize: "13px", color: "#a1a1aa", lineHeight: "1.5", margin: "0 0 24px 0", flexGrow: 1 }}>
                    {car.bestFor}
                  </p>
                  
                  <div style={{ marginTop: "auto", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "16px", display: "flex", alignItems: "center", justifyContent: "between", gap: "10px" }}>
                    <span style={{ fontSize: "16px", fontWeight: "900", color: "#fff", flexGrow: 1 }}>{car.price}</span>
                    <a
                      href={`https://wa.me{phone}?text=${customMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        borderRadius: "8px",
                        backgroundColor: "#eab308",
                        padding: "10px 16px",
                        fontSize: "12px",
                        fontWeight: "bold",
                        color: "#000",
                        textDecoration: "none",
                        whiteSpace: "nowrap"
                      }}
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
