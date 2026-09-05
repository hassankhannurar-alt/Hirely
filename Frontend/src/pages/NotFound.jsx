import { Link } from "react-router-dom";
import { ArrowRight, Home } from "lucide-react";

const Illustration = () => (
  <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-sm mx-auto">
    {/* Big 404 */}
    <text x="200" y="160" textAnchor="middle" fontSize="140" fontWeight="900" fill="#1a1a2e" fontFamily="sans-serif" opacity="0.1">404</text>

    {/* Floating elements */}
    <circle cx="80" cy="80" r="6" fill="#fbbf24" opacity="0.6" />
    <circle cx="320" cy="100" r="4" fill="#f97316" opacity="0.5" />
    <circle cx="60" cy="200" r="5" fill="#fbbf24" opacity="0.4" />
    <circle cx="340" cy="220" r="7" fill="#f97316" opacity="0.5" />
    <circle cx="150" cy="60" r="3" fill="#fbbf24" opacity="0.6" />
    <circle cx="280" cy="50" r="5" fill="#f97316" opacity="0.4" />

    {/* Stars */}
    <path d="M100 120l3-8 3 8 8 3-8 3-3 8-3-8-8-3z" fill="#fbbf24" opacity="0.7" />
    <path d="M300 80l2-6 2 6 6 2-6 2-2 6-2-6-6-2z" fill="#f97316" opacity="0.6" />
    <path d="M330 180l2-5 2 5 5 2-5 2-2 5-2-5-5-2z" fill="#fbbf24" opacity="0.5" />

    {/* Broken link chain */}
    <g transform="translate(130, 100)">
      <rect x="0" y="0" width="60" height="30" rx="15" stroke="#1a1a2e" strokeWidth="4" fill="none" />
      <rect x="80" y="0" width="60" height="30" rx="15" stroke="#1a1a2e" strokeWidth="4" fill="none" />
      <line x1="60" y1="15" x2="80" y2="15" stroke="#1a1a2e" strokeWidth="4" strokeDasharray="4 4" />
    </g>

    {/* Sad face circle */}
    <circle cx="200" cy="190" r="50" fill="#fff7ed" stroke="#f97316" strokeWidth="3" />
    <circle cx="183" cy="180" r="5" fill="#1a1a2e" />
    <circle cx="217" cy="180" r="5" fill="#1a1a2e" />
    <path d="M180 205 Q200 192 220 205" stroke="#1a1a2e" strokeWidth="3" fill="none" strokeLinecap="round" />

    {/* Question marks */}
    <text x="100" y="250" fontSize="30" fontWeight="700" fill="#fbbf24" opacity="0.5">?</text>
    <text x="290" y="260" fontSize="24" fontWeight="700" fill="#f97316" opacity="0.4">?</text>
    <text x="50" y="160" fontSize="20" fontWeight="700" fill="#fbbf24" opacity="0.3">?</text>
  </svg>
);

const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 max-w-lg w-full text-center">
        <Illustration />

        <h1 className="text-5xl sm:text-6xl font-black text-[#1a1a2e] font-sans tracking-tight">
          404
        </h1>

        <h2 className="text-xl sm:text-2xl font-bold text-[#1a1a2e] mt-4 font-serif">
          Oops! You&apos;re Lost
        </h2>

        <p className="text-gray-500 mt-2 text-sm sm:text-base font-sans">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 via-orange-400 to-orange-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 text-sm sm:text-base"
          >
            <Home size={18} />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 border-2 border-gray-200 text-gray-600 font-semibold px-8 py-3.5 rounded-full hover:border-orange-300 hover:text-orange-500 transition-all duration-200 text-sm sm:text-base"
          >
            Go Back
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
