import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// ---- Utility Logic (Testable) ----
export const planPrices = {
  "1 Month Plan": 2000,
  "3 Month Plan": 5000,
  "6 Month Plan": 9000,
  "12 Month Plan": 16000,
};

export function calculateAmount(plan) {
  return planPrices[plan] || 0;
}

export default function GymWebsite() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "",
    address: "",
  });

  const [selectedAmount, setSelectedAmount] = useState(0);

  const handleChange = (e) => {
    const updatedData = { ...formData, [e.target.name]: e.target.value };
    setFormData(updatedData);

    if (e.target.name === "plan") {
      setSelectedAmount(calculateAmount(e.target.value));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedAmount) {
      alert("Please select a membership plan");
      return;
    }

    const savedData = {
      ...formData,
      amount: selectedAmount,
      paymentMode: "Cash / QR",
    };

    localStorage.setItem("gymAdmission", JSON.stringify(savedData));

    alert("Admission Form Submitted ✅\nPlease complete payment via Cash or PhonePe QR.");
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="flex justify-between items-center px-6 py-4 bg-black/80 backdrop-blur-md fixed w-full z-50">
        <h1 className="text-2xl font-bold text-red-500">Sagar Fitness Gym</h1>
        <nav className="hidden md:flex gap-8 font-medium">
          <a href="#home" className="hover:text-red-500 transition">Home</a>
          <a href="#admission" className="hover:text-red-500 transition">Admission</a>
          <a href="#contact" className="hover:text-red-500 transition">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1599058917765-a780eda07a3e')",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center bg-black/70 p-10 rounded-2xl"
        >
          <h2 className="text-5xl font-bold mb-6 text-red-500">
            Transform Your Body
          </h2>
          <p className="mb-6 text-gray-300 max-w-xl">
            Join Sagar Fitness Gym and start your journey today.
          </p>
          <a href="#admission">
            <Button className="bg-red-600 hover:bg-red-700 text-lg px-8 py-6 rounded-2xl">
              Join Now
            </Button>
          </a>
        </motion.div>
      </section>

      {/* Admission Section */}
      <section id="admission" className="py-20 px-6 md:px-20 bg-gray-800">
        <h3 className="text-3xl font-bold text-center mb-12 text-red-500">
          Gym Membership Admission
        </h3>
        <div className="max-w-3xl mx-auto bg-black p-8 rounded-2xl shadow-2xl">
          <form onSubmit={handleSubmit} className="grid gap-6">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              onChange={handleChange}
              className="p-3 rounded-xl bg-gray-900 border border-gray-700"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              onChange={handleChange}
              className="p-3 rounded-xl bg-gray-900 border border-gray-700"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              onChange={handleChange}
              className="p-3 rounded-xl bg-gray-900 border border-gray-700"
            />
            <select
              name="plan"
              required
              onChange={handleChange}
              className="p-3 rounded-xl bg-gray-900 border border-gray-700"
            >
              <option value="">Select Membership Plan</option>
              <option>1 Month Plan</option>
              <option>3 Month Plan</option>
              <option>6 Month Plan</option>
              <option>12 Month Plan</option>
            </select>

            {selectedAmount > 0 && (
              <div className="text-green-400 font-semibold text-lg">
                Amount to Pay: ₹{selectedAmount}
              </div>
            )}

            <textarea
              name="address"
              placeholder="Your Address"
              required
              onChange={handleChange}
              className="p-3 rounded-xl bg-gray-900 border border-gray-700"
            />

            <Button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-lg py-6 rounded-2xl"
            >
              Submit Admission
            </Button>
          </form>

          {/* Payment Options */}
          <div className="mt-10 text-center">
            <h4 className="text-xl font-bold text-red-400 mb-4">
              Payment Options
            </h4>

            <p className="text-gray-300 mb-4">
              ✅ Cash Payment Available at Gym Counter
            </p>

            <p className="text-gray-300 mb-4">
              📲 Or Scan PhonePe QR Code Below
            </p>

            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=yourphonepe@upi"
              alt="PhonePe QR Code"
              className="mx-auto rounded-xl border border-gray-700"
            />

            <p className="text-sm text-gray-500 mt-3">
              (Replace UPI ID with your actual PhonePe UPI ID)
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 md:px-20 bg-gray-900 text-center">
        <h3 className="text-3xl font-bold mb-6 text-red-500">Contact Us</h3>
        <p className="text-gray-400 mb-4">📍 Prayagraj, Uttar Pradesh</p>
        <p className="text-gray-400 mb-4">📞 +91 9876543210</p>
      </section>

      {/* Footer */}
      <footer className="bg-black text-center py-6 text-gray-500">
        © 2026 Sagar Fitness Gym. All Rights Reserved.
      </footer>
    </div>
  );
}

// ---- Basic Runtime Test Cases ----
if (typeof window !== "undefined") {
  console.assert(calculateAmount("1 Month Plan") === 2000, "Test Failed: 1 Month Plan");
  console.assert(calculateAmount("3 Month Plan") === 5000, "Test Failed: 3 Month Plan");
  console.assert(calculateAmount("Invalid Plan") === 0, "Test Failed: Invalid Plan");
}
