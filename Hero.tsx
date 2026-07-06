import Image from "next/image";

export default function Hero() {
  return (
    <section style={{
      position: "relative",
      width: "100%",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      backgroundColor: "#000",
      padding: "100px 24px 60px 24px",
      boxSizing: "border-box"
    }}>
      {/* Background Image Wrapper */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Image
          src="/images/hero.jpg"
          alt="The RK Travels"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center", opacity: 0.35 }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.85), rgba(0,0,0,0.5), #0b0b0b)" }} />
      </div>

      {/* Main Content Area */}
      <div style={{
        position: "relative",
        zIndex: 10,
        width: "100%",
        maxWidth: "1000px",
        margin: "0 auto",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>
        
        {/* Top Header Badge */}
        <div style={{ display: "flex", alignItems: "center", justifyItems: "center", gap: "12px", marginBottom: "24px" }}>
          <span style={{ color: "#eab308", fontSize: "12px", letterSpacing: "4px" }}>★★★★★</span>
          <span style={{ fontSize: "11px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "6px", color: "#eab308" }}>
            The RK Travels
          </span>
          <span style={{ color: "#eab308", fontSize: "12px", letterSpacing: "4px" }}>★★★★★</span>
        </div>

        {/* Heading */}
        <h1 style={{
          fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
          fontWeight: "900",
          color: "#fff",
          lineHeight: "1.15",
          margin: "0 0 24px 0",
          maxWidth: "850px"
        }}>
          Premium Cab Service
          <span style={{ display: "block", color: "#eab308", marginTop: "8px" }}>Across India</span>
        </h1>

        {/* Custom Central Divider */}
        <div style={{ display: "flex", alignItems: "center", width: "100%", maxWidth: "240px", gap: "16px", marginBottom: "24px" }}>
          <div style={{ height: "1px", flex: 1, backgroundColor: "rgba(234,179,8,0.3)" }} />
          <span style={{ fontSize: "18px" }}>🚖</span>
          <div style={{ height: "1px", flex: 1, backgroundColor: "rgba(234,179,8,0.3)" }} />
        </div>

        {/* Description Text */}
        <p style={{
          maxWidth: "680px",
          fontSize: "clamp(0.85rem, 2vw, 1.1rem)",
          color: "#d4d4d8",
          lineHeight: "1.6",
          margin: "0 0 40px 0",
          fontWeight: "400"
        }}>
          Reliable commercial vehicles for local rides, airport transfers, outstation trips and tour travel. 
          Book Dzire, Ertiga, Innova Crysta and Tempo Traveller with experienced drivers.
        </p>

        {/* Buttons Grid Section Fixed */}
        <div style={{
          display: "flex",
          gap: "16px",
          width: "100%",
          maxWidth: "420px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "64px"
        }}>
          <a href="#fleet" style={{
            flex: "1 1 180px",
            padding: "16px 32px",
            backgroundColor: "#eab308",
            color: "#000",
            fontWeight: "800",
            borderRadius: "12px",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            fontSize: "15px",
            boxShadow: "0 10px 15px -3px rgba(234,179,8,0.15)"
          }}>
            <span>🚕</span> Book a Cab
          </a>

          <a href="#packages" style={{
            flex: "1 1 180px",
            padding: "16px 32px",
            border: "1px solid rgba(234,179,8,0.5)",
            color: "#eab308",
            fontWeight: "800",
            borderRadius: "12px",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            fontSize: "15px",
            backgroundColor: "transparent"
          }}>
            <span>📍</span> Explore Tours
          </a>
        </div>

        {/* Feature Grid Badges */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "16px",
          width: "100%",
          maxWidth: "850px"
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", padding: "16px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.08)", backgroundColor: "rgba(24,24,27,0.5)", backdropFilter: "blur(8px)" }}>
            <span style={{ fontSize: "20px" }}>🎧</span>
            <span style={{ fontSize: "14px", fontWeight: "6px", color: "#fff", whiteSpace: "nowrap" }}>24×7 Support</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", padding: "16px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.08)", backgroundColor: "rgba(24,24,27,0.5)", backdropFilter: "blur(8px)" }}>
            <span style={{ fontSize: "20px" }}>🚘</span>
            <span style={{ fontSize: "14px", fontWeight: "6px", color: "#fff", whiteSpace: "nowrap" }}>Commercial Vehicles</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", padding: "16px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.08)", backgroundColor: "rgba(24,24,27,0.5)", backdropFilter: "blur(8px)" }}>
            <span style={{ fontSize: "20px" }}>📍</span>
            <span style={{ fontSize: "14px", fontWeight: "6px", color: "#fff", whiteSpace: "nowrap" }}>Local & Outstation</span>
          </div>
        </div>

      </div>
    </section>
  );
}
