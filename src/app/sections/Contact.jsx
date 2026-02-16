"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("Sending...");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } else {
      setStatus("Something went wrong.");
    }
  };

  return (
    <motion.section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center px-6"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-4xl font-bold mb-8 text-blue-400">
        Contact Me
      </h2>

      <div className="bg-gray-800 p-8 rounded-xl w-full max-w-lg shadow-lg placeholder:text-gray-400">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="p-3 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500 placeholder:text-gray-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="p-3 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500 placeholder:text-gray-400"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
            className="p-3 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500 placeholder:text-gray-400"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 py-3 rounded font-medium transition"
          >
            Send Message
          </button>

          {status && (
            <p className="text-sm text-gray-400 mt-2">{status}</p>
          )}
        </form>
      </div>
    </motion.section>
  );
}
