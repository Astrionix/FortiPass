"use client";

import { useState, useEffect } from "react";
import PasswordInput from "@/components/PasswordInput";
import StrengthBar from "@/components/StrengthBar";
import Suggestions from "@/components/Suggestions";
import { ShieldCheck } from "lucide-react";

export default function Home() {
  const [password, setPassword] = useState("");
  const [strengthData, setStrengthData] = useState({
    score: 0,
    strength: "Weak",
    suggestions: [] as string[],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkStrength = async () => {
      if (!password) {
        setStrengthData({ score: 0, strength: "Weak", suggestions: [] });
        return;
      }

      setLoading(true);
      try {
        let apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        if (apiUrl.endsWith('/')) {
          apiUrl = apiUrl.slice(0, -1);
        }
        const res = await fetch(`${apiUrl}/api/check-strength`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password }),
        });
        const data = await res.json();
        setStrengthData(data);
      } catch (error) {
        console.error("Error checking strength:", error);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(() => {
      checkStrength();
    }, 300); // 300ms debounce

    return () => clearTimeout(debounceTimer);
  }, [password]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden p-8 transition-all duration-300 hover:shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-indigo-100 dark:bg-indigo-900 p-3 rounded-full mb-4">
            <ShieldCheck className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white text-center">
            FortiPass
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-center mt-2">
            Intelligent Password Strength Analyzer
          </p>
        </div>

        <div className="space-y-6">
          <PasswordInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <StrengthBar
            score={strengthData.score}
            strength={strengthData.strength}
          />

          <Suggestions suggestions={strengthData.suggestions} />
        </div>

        <div className="mt-8 text-center text-xs text-gray-400 dark:text-gray-500">
          Secure • Private • Real-time
        </div>
      </div>
    </main>
  );
}
