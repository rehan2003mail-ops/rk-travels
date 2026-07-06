export default function Navbar() {
  return (
    <header style={{
      position: "fixed",
      left: 0,
      top: 0,
      zIndex: 9999,
      width: "100%",
      borderBottom: "1px solid rgba(255,255,255,0.08)",
      backgroundColor: "rgba(0, 0, 0, 0.85)",
      backdropFilter: "blur(16px)",
      boxSizing: "border-box"
    }}>
      <div style={{
        margin: "0 auto",
        display: "flex",
        height: "80px",
        maxWidth: "1200px",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        boxSizing: "border-box"
      }}>
        {/* Brand Logo Section */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <h1 style={{
            fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)",
            fontWeight: "900",
            letterSpacing: "1px",
            color: "#eab308",
            margin: 0
          }}>
            THE RK TRAVELS
          </h1>
          <p style={{ fontSize: "11px", color: "#d4d4d8", margin: 0, letterSpacing: "0.5px" }}>
            Cabs • Tours • 24×7 Active
          </p>
        </div>

        {/* Desktop Smooth Navigation Links */}
        <nav style={{
          display: "flex",
          alignItems: "center",
          gap: "32px",
          height: "100%"
        }} className="hidden md:flex">
          <a style={{ textDecoration: "none", fontSize: "14px", fontWeight: "600", color: "#eab308", borderBottom: "2px solid #eab308", paddingBottom: "6px" }} href="#">
            Home
          </a>
          <a style={{ textDecoration: "none", fontSize: "14px", fontWeight: "600", color: "#fff", transition: "0.2s", paddingBottom: "6px" }} href="#fleet">
            Fleet
          </a>
          <a style={{ textDecoration: "none", fontSize: "14px", fontWeight: "600", color: "#fff", transition: "0.2s", paddingBottom: "6px" }} href="#packages">
            Packages
          </a>
          <a style={{ textDecoration: "none", fontSize: "14px", fontWeight: "600", color: "#fff", transition: "0.2s", paddingBottom: "6px" }} href="#reviews">
            Reviews
          </a>
          <a style={{ textDecoration: "none", fontSize: "14px", fontWeight: "600", color: "#fff", transition: "0.2s", paddingBottom: "6px" }} href="#why-choose-us">
            Why Us
          </a>
        </nav>

        {/* Right CTA Button */}
        <a
          href="https://wa.me"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            borderRadius: "9999px",
            backgroundColor: "#eab308",
            padding: "12px 24px",
            fontSize: "13px",
            fontWeight: "bold",
            color: "#000000",
            textDecoration: "none",
            boxShadow: "0 4px 12px rgba(234,179,8,0.15)",
            transition: "0.2s"
          }}
        >
          Book Now →
        </a>
      </div>
    </header>
  );
}
