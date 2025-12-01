"use client";

import { motion } from "framer-motion";

interface StrengthBarProps {
    score: number;
    strength: string;
}

const StrengthBar = ({ score, strength }: StrengthBarProps) => {
    // Map score (0-8 roughly) to percentage (0-100)
    // Cap at 100
    const percentage = Math.min((score / 7) * 100, 100);

    const getColor = () => {
        if (strength === "Weak") return "bg-red-500";
        if (strength === "Medium") return "bg-amber-500";
        return "bg-green-500";
    };

    const getTextColor = () => {
        if (strength === "Weak") return "text-red-500";
        if (strength === "Medium") return "text-amber-500";
        return "text-green-500";
    };

    return (
        <div className="w-full mt-4">
            <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Strength</span>
                <span className={`text-sm font-bold ${getTextColor()}`}>{strength}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 overflow-hidden">
                <motion.div
                    className={`h-2.5 rounded-full ${getColor()}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                />
            </div>
        </div>
    );
};

export default StrengthBar;
