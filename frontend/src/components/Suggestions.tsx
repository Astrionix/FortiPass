import { motion, AnimatePresence } from "framer-motion";

interface SuggestionsProps {
    suggestions: string[];
}

const Suggestions = ({ suggestions }: SuggestionsProps) => {
    if (suggestions.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700"
        >
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Suggestions</h3>
            <ul className="list-disc list-inside space-y-1">
                <AnimatePresence>
                    {suggestions.map((suggestion, index) => (
                        <motion.li
                            key={suggestion} // Use suggestion text as key for better animation tracking
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            transition={{ delay: index * 0.1 }}
                            className="text-sm text-gray-600 dark:text-gray-400"
                        >
                            {suggestion}
                        </motion.li>
                    ))}
                </AnimatePresence>
            </ul>
        </motion.div>
    );
};

export default Suggestions;

