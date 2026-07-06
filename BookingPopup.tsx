"use client";

import { useEffect, useState } from "react";

export default function BookingPopup() {
  const [open, setOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [tripType, setTripType] = useState("One Way");

  const phone = "917982523049";

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const message = `Hello The RK Travels, I want to book a cab/tour.\n\nName: ${form.get("fullName")}\nMobile: ${form.get("mobile")}\nEmail: ${form.get("email")}\nTrip Type: ${tripType}\nVehicle: ${form.get("vehicle")}\nPickup: ${form.get("pickup")}\nDrop: ${form.get("drop")}\nPickup Date: ${form.get("pickupDate")}\n${tripType === "Round Trip" ? `Return Date: ${form.get("returnDate")}\n` : ""}Pickup Time: ${form.get("pickupTime")}\nPassengers: ${form.get("passengers")}\nMessage: ${form.get("message")}`;

    window.open(`https://wa.me{phone}?text=${encodeURIComponent(message)}`, "_blank");
  }

  if (!open) return null;

  // Global styles for inputs placeholder and animations
  const inputStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.1)",
    backgroundColor: "#18181b",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box" as const
  };

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      zIndex: 9999,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "rgba(0,0,0,0.85)",
      backdropFilter: "blur(12px)",
      padding: "16px",
      boxSizing: "border-box"
    }}>
      <div style={{
        position: "relative",
        width: "100%",
        maxWidth: "750px",
        backgroundColor: "#09090b",
        border: "1px solid rgba(234,179,8,0.2)",
        borderRadius: "28px",
        padding: "32px",
        boxSizing: "border-box",
        boxShadow: "0 25px 50px -12px rgba(234,179,8,0.1)"
      }}>

        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          style={{
            position: "absolute",
            right: "20px",
            top: "20px",
            borderRadius: "50%",
            backgroundColor: "#18181b",
            border: "1px solid rgba(255,255,255,0.05)",
            width: "32px",
            height: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#a1a1aa",
            cursor: "pointer"
          }}
        >
          ✕
        </button>

        {!showForm ? (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <p style={{ fontSize: "11px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "4px", color: "#eab308", margin: "0 0 12px 0" }}>The RK Travels</p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: "900", color: "#fff", margin: "0 0 12px 0" }}>Need a Cab or Tour?</h2>
            <p style={{ fontSize: "14px", color: "#a1a1aa", maxWidth: "420px", margin: "0 auto 24px auto", lineHeight: "1.5" }}>
              Dzire, Ertiga, Innova Crysta, Tempo Traveller and customized packages available instantly.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center", marginBottom: "32px" }}>
              <span style={{ fontSize: "12px", border: "1px solid rgba(255,255,255,0.05)", backgroundColor: "#18181b", padding: "6px 14px", borderRadius: "9999px", color: "#e4e4e7" }}>🚖 Instant Cab</span>
              <span style={{ fontSize: "12px", border: "1px solid rgba(255,255,255,0.05)", backgroundColor: "#18181b", padding: "6px 14px", borderRadius: "9999px", color: "#e4e4e7" }}>🛕 Tour Packages</span>
              <span style={{ fontSize: "12px", border: "1px solid rgba(255,255,255,0.05)", backgroundColor: "#18181b", padding: "6px 14px", borderRadius: "9999px", color: "#e4e4e7" }}>📞 24×7 Support</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px" }}>
              <button
                onClick={() => setShowForm(true)}
                style={{ padding: "14px 36px", backgroundColor: "#eab308", color: "#000", fontWeight: "bold", borderRadius: "12px", border: "none", cursor: "pointer", fontSize: "15px" }}
              >
                Start Booking
              </button>
              <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "#71717a", cursor: "pointer", fontSize: "14px" }}>
                Maybe Later
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 style={{ textTransform: "capitalize", fontSize: "24px", fontWeight: "900", color: "#fff", textAlign: "center", marginBottom: "24px" }}>Instant Enquiry</h2>
            <form onSubmit={handleSubmit} style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
              maxHeight: "65vh",
              overflowY: "auto",
              paddingRight: "4px"
            }}>
              <input name="fullName" required placeholder="Full Name" style={inputStyle} />
              <input name="mobile" required placeholder="Mobile Number" style={inputStyle} />
              <input name="email" type="email" placeholder="Email ID (Optional)" style={inputStyle} />

              <select name="vehicle" required style={inputStyle}>
                <option value="" style={{ background: "#18181b" }}>Select Vehicle</option>
                <option style={{ background: "#18181b" }}>Dzire</option>
                <option style={{ background: "#18181b" }}>Ertiga</option>
                <option style={{ background: "#18181b" }}>Innova Crysta</option>
                <option style={{ background: "#18181b" }}>Tempo Traveller / Urbania</option>
                <option style={{ background: "#18181b" }}>Tour Package</option>
              </select>

              <select value={tripType} onChange={(e) => setTripType(e.target.value)} style={inputStyle}>
                <option style={{ background: "#18181b" }}>One Way</option>
                <option style={{ background: "#18181b" }}>Round Trip</option>
              </select>

              <input name="passengers" type="number" min="1" placeholder="No. of Passengers" style={inputStyle} />
              <input name="pickup" required placeholder="Pickup Location" style={inputStyle} />
              <input name="drop" required placeholder="Drop Location" style={inputStyle} />

              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label style={{ fontSize: "11px", color: "#71717a", fontWeight: "bold" }}>PICKUP DATE</label>
                <input name="pickupDate" type="date" required style={inputStyle} />
              </div>

              {tripType === "Round Trip" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <label style={{ fontSize: "11px", color: "#71717a", fontWeight: "bold" }}>RETURN DATE</label>
                  <input name="returnDate" type="date" required style={inputStyle} />
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label style={{ fontSize: "11px", color: "#71717a", fontWeight: "bold" }}>PICKUP TIME</label>
                <input name="pickupTime" type="time" required style={inputStyle} />
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <textarea name="message" rows={2} placeholder="Special Request (Optional)" style={inputStyle} />
              </div>

              <button type="submit" style={{
                gridColumn: "1 / -1",
                borderRadius: "12px",
                backgroundColor: "#eab308",
                padding: "14px 0",
                fontSize: "15px",
                fontWeight: "bold",
                color: "#000",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(234,179,8,0.2)"
              }}>
                Send Enquiry on WhatsApp
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
