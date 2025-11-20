"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const quotes = [
  "I told my computer I needed a break, and it said '404: No coffee found.'",
  "Why did the programmer quit his job? Because he didn't get arrays.",
  "I would tell you a joke about UDP, but you might not get it.",
  "Debugging: The art of removing bugs that you didn't know existed.",
  "I don't always test my code, but when I do, I do it in production."
];

export default function MemeQuote() {
  const [quote, setQuote] = useState("");

  const generate = () => {
    const idx = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[idx]);
  };

  useEffect(() => {
    generate();
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xl font-medium text-center">{quote}</p>
      <Button onClick={generate}>New Quote</Button>
    </div>
  );
}
