import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, X } from "lucide-react";

const LoginPromptModal = ({ onClose }) => {
  const navigate = useNavigate();

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal card */}
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 font-serif"
        style={{
          animation: "modalPop 0.35s cubic-bezier(.22,1,.36,1) both",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all duration-200"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Icon */}
        <div className="flex justify-center mb-5">
          <div className="w-16 h-16 bg-[#0b1628]/8 rounded-2xl flex items-center justify-center">
            <Lock className="w-8 h-8 text-[#0b1628]" />
          </div>
        </div>

        {/* Text */}
        <div className="text-center mb-7">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Login Required
          </h2>
          <p className="text-sm text-gray-500 font-sans leading-relaxed">
            Please login to book this worker.
            <br />
            Create an account or sign in to continue.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/login")}
            className="w-full flex items-center justify-center gap-2 bg-[#0b1628] hover:bg-slate-700 active:scale-[0.98] text-white font-sans font-bold text-sm py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate("/register")}
            className="w-full flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 active:scale-[0.98] border border-gray-200 hover:border-gray-300 text-gray-800 font-sans font-bold text-sm py-3.5 rounded-xl transition-all duration-200"
          >
            Create Account
          </button>
          <button
            onClick={onClose}
            className="w-full text-sm font-sans font-semibold text-gray-400 hover:text-gray-600 py-2 transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      </div>

      <style>{`
        @keyframes modalPop {
          from { opacity: 0; transform: scale(0.94) translateY(12px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);    }
        }
      `}</style>
    </div>
  );
};

export default LoginPromptModal;
