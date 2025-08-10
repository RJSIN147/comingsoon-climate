"use client";

import { useState } from "react";
import { saveEmailToFirestore } from "./firebaseClient";

export default function Home() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState("");
  const [notifColor, setNotifColor] = useState("bg-green-600");

  async function saveEmail(email: string) {
    return await saveEmailToFirestore(email);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setNotification("");
    const success = await saveEmail(email);
    if (success) {
      setNotification("Thanks! We'll keep you updated.");
      setNotifColor("bg-green-600");
      setEmail("");
    } else {
      setNotification("Sorry, there was an error. Please try again.");
      setNotifColor("bg-red-600");
    }
    setLoading(false);
    setTimeout(() => setNotification(""), 3000);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 text-gray-800">
      <div className="container mx-auto max-w-md p-6 text-center bg-white rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-4 text-blue-900">
          Climate Trust Network
        </h1>
        <p className="subtitle text-lg text-gray-600 mb-6">
          We are busy working on something amazing
        </p>
        <form className="email-form mb-6 w-full" onSubmit={handleSubmit}>
          <input
            type="email"
            className="email-input w-full p-3 border-2 border-gray-200 rounded-lg mb-3 focus:border-blue-500 outline-none"
            placeholder="Drop your email to stay updated"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            className="btn btn-primary w-full py-3 px-6 font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition mb-3"
            disabled={loading}
          >
            {loading ? "Saving..." : "Notify Me"}
          </button>
        </form>
        <button
          className="btn btn-secondary w-full py-3 px-6 font-semibold rounded-lg border-2 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white transition"
          onClick={() => alert("Demo coming soon!")}
        >
          Check Demo
        </button>
        {notification && (
          <div
            className={`notification mt-4 p-3 rounded-lg text-white ${notifColor} transition`}
          >
            {notification}
          </div>
        )}
      </div>
    </main>
  );
}
