import React, { useEffect, useState } from "react";

export default function QuotesSection() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // ✅ Motivational Spark API (free + CORS enabled)
  const QUOTES_API =
    "https://motivational-spark-api.vercel.app/api/quotes/random";

  const fetchQuote = async () => {
    try {
      const res = await fetch(QUOTES_API);
      if (!res.ok) throw new Error("Network response was not ok");

      const data = await res.json();
      // The API returns data like: { "quote": "...", "author": "..." }
      setQuote({
        text: data.quote || "Stay positive and keep moving forward.",
        author: data.author || "Unknown",
      });

      setError(false);
    } catch (err) {
      console.error("Fetch failed:", err);
      setError(true);
      setQuote({
        text: "Unable to load quotes. Please try again later.",
        author: "",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
    const interval = setInterval(fetchQuote, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="quotes">
      <h3>Words of Strength</h3>

      {loading ? (
        <p>Loading quotes...</p>
      ) : (
        <blockquote className="quote-card fade-in">
          <p className="quote-text">“{quote?.text}”</p>
          <footer className="quote-author">
            {quote?.author && `— ${quote.author}`}
          </footer>
        </blockquote>
      )}

      {error && (
        <p style={{ color: "red", marginTop: "0.5rem" }}>
          ⚠️ Could not fetch quotes. Please try again later.
        </p>
      )}
    </section>
  );
}
