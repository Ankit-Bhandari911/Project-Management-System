import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../../components/auths/AuthLayout";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Email address is required");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address");
      return;
    }

    setError("");

    // Temporary frontend-only demonstration.
    toast.success("Email form validated successfully!");
  };

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your email address and we'll help you reset your password."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email address
          </label>

          <div className="relative">
            <Mail
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="you@example.com"
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#7562D9] focus:ring-4 focus:ring-[#7562D9]/10"
            />
          </div>

          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-[#7562D9] hover:bg-[#6250C7] text-white font-semibold py-3 rounded-xl transition shadow-lg shadow-[#7562D9]/20"
        >
          Send reset instructions
        </button>
      </form>

      <Link
        to="/login"
        className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#7562D9] mt-7"
      >
        <ArrowLeft size={17} />
        Back to login
      </Link>
    </AuthLayout>
  );
}

export default ForgotPassword;
