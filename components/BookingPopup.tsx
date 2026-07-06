"use client";

import { useEffect, useState } from "react";

export default function BookingPopup() {
  const [open, setOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [tripType, setTripType] = useState("One Way");

  const phone = "917982523049";

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const message = `
Hello The RK Travels,

I want to book a cab/tour.

Name: ${form.get("fullName")}
Mobile: ${form.get("mobile")}
Email: ${form.get("email")}
Trip Type: ${tripType}
Vehicle: ${form.get("vehicle")}
Pickup: ${form.get("pickup")}
Drop: ${form.get("drop")}
Pickup Date: ${form.get("pickupDate")}
${tripType === "Round Trip" ? `Return Date: ${form.get("returnDate")}` : ""}
Pickup Time: ${form.get("pickupTime")}
Passengers: ${form.get("passengers")}
Message: ${form.get("message")}
`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank");
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-4 backdrop-blur-md">
      <div className="relative w-full max-w-4xl animate-[popup_0.35s_ease-out] rounded-[32px] border border-yellow-400/30 bg-zinc-950/95 p-8 md:p-10 shadow-2xl shadow-yellow-500/10">
        <style>{`
          @keyframes popup {
            from { opacity: 0; transform: scale(0.92) translateY(20px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
          }
        `}</style>

        <button
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 rounded-full bg-zinc-800 px-3 py-1 text-white hover:bg-zinc-700"
        >
          ✕
        </button>

        {!showForm ? (
          <div className="py-10 md:py-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[5px] text-yellow-400">
              The RK Travels
            </p>

            <h2 className="mt-4 text-4xl font-extrabold text-white">
              Need a Cab or Tour Package?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-gray-400">
              Dzire, Ertiga, Innova Crysta, Tempo Traveller and India tour packages available instantly.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-gray-300">
              <span className="rounded-full border border-yellow-500/30 px-4 py-2">🚘 Instant Cab</span>
              <span className="rounded-full border border-yellow-500/30 px-4 py-2">🛕 Tour Packages</span>
              <span className="rounded-full border border-yellow-500/30 px-4 py-2">24×7 Support</span>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="mt-8 rounded-full bg-yellow-400 px-10 py-4 font-bold text-black hover:bg-yellow-300"
            >
              Start Booking
            </button>

            <button
              onClick={() => setOpen(false)}
              className="ml-4 mt-8 text-gray-400 hover:text-white"
            >
              Maybe Later
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-center text-3xl font-bold text-white">
              Instant Booking Enquiry
            </h2>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 md:grid-cols-2">
              <input name="fullName" required placeholder="Full Name" className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-yellow-400" />
              <input name="mobile" required placeholder="Mobile Number" className="rounded-xl border border-zinc-700 bg-zinc-900 p-34text-white outline-none focus:border-yellow-400" />
              <input name="email" type="email" placeholder="Email ID" className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-yellow-400" />

              <select name="vehicle" required className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-yellow-400">
                <option value="">Select Vehicle</option>
                <option>Dzire</option>
                <option>Ertiga</option>
                <option>Innova Crysta</option>
                <option>Tempo Traveller</option>
                <option>Tour Package</option>
              </select>

              <select value={tripType} onChange={(e) => setTripType(e.target.value)} className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-yellow-400">
                <option>One Way</option>
                <option>Round Trip</option>
              </select>

              <input name="passengers" type="number" min="1" placeholder="No. of Passengers" className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-yellow-400" />

              <input name="pickup" required list="locations" placeholder="Pickup Location" className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-yellow-400" />
              <input name="drop" required list="locations" placeholder="Drop Location" className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-yellow-400" />

              <datalist id="locations">
                <option value="Delhi" />
                <option value="New Delhi" />
                <option value="Noida" />
                <option value="Gurugram" />
                <option value="Ghaziabad" />
                <option value="Agra" />
                <option value="Mathura" />
                <option value="Vrindavan" />
                <option value="Ayodhya" />
                <option value="Lucknow" />
                <option value="Varanasi" />
                <option value="Haridwar" />
                <option value="Rishikesh" />
                <option value="Dehradun" />
                <option value="Jaipur" />
                <option value="Ujjain" />
                <option value="Patna" />
              </datalist>

              <input name="pickupDate" type="date" required className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-yellow-400" />

              {tripType === "Round Trip" && (
                <input name="returnDate" type="date" required className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-yellow-400" />
              )}

              <input name="pickupTime" type="time" required className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-yellow-400" />

              <textarea name="message" rows={3} placeholder="Special Request" className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-yellow-400 md:col-span-2" />

              <button className="rounded-full bg-yellow-400 py-3 font-bold text-black hover:bg-yellow-300 md:col-span-2">
                Send Enquiry on WhatsApp
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}