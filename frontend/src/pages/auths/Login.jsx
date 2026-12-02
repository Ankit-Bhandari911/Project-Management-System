import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../../components/auths/AuthLayout";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Temporary frontend-only login demonstration.
    toast.success("Login form validated successfully!");

    navigate("/");
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Enter your details to access your TaskFlow account."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email */}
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
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#1E3B2F] focus:ring-4 focus:ring-[#1E3B2F]/10 transition"
            />
          </div>

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-gray-700">
              Password
            </label>

            <Link
              to="/forgot-password"
              className="text-sm font-medium text-[#1E3B2F] hover:text-[#152B21]"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <Lock
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full pl-11 pr-12 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#1E3B2F] focus:ring-4 focus:ring-[#1E3B2F]/10 transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        {/* Remember me */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleChange}
            id="rememberMe"
            className="w-4 h-4 accent-[#1E3B2F]"
          />

          <label htmlFor="rememberMe" className="text-sm text-gray-600">
            Remember me
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-[#1E3B2F] hover:bg-[#152B21] text-white font-semibold py-3 rounded-xl transition shadow-lg shadow-[#1E3B2F]/20"
        >
          Sign in
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-7">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-[#1E3B2F] hover:text-[#152B21]"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
