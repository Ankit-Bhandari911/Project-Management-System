import { CheckCircle2, Zap } from "lucide-react";

function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-[#F6F7EB] flex">
      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#1E3B2F] text-white p-12 flex-col justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F4EAD5] text-[#1E3B2F] flex items-center justify-center">
              <Zap size={23} />
            </div>
            <span className="text-2xl font-bold">TaskFlow</span>
          </div>
        </div>

        <div className="max-w-lg">
          <p className="text-[#F4EAD5] font-semibold mb-4">
            WORK SMARTER. ACHIEVE MORE.
          </p>

          <h1 className="text-5xl font-bold leading-tight mb-6">
            Everything your team needs to get work done.
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            Plan projects, organize tasks, and collaborate with your team
            from one simple workspace.
          </p>

          <div className="space-y-4">
            {[
              "Organize all your projects in one place",
              "Track progress and manage deadlines",
              "Collaborate with your entire team",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="text-[#F4EAD5]" size={20} />
                <span className="text-gray-200">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-gray-400 text-sm">
          © 2026 TaskFlow. All rights reserved.
        </p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center justify-center gap-2 mb-10">
            <div className="w-9 h-9 rounded-lg bg-[#1E3B2F] text-white flex items-center justify-center">
              <Zap size={21} />
            </div>
            <span className="text-2xl font-bold text-[#1E3B2F]">
              TaskFlow
            </span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-[#1E3B2F]">
              {title}
            </h2>
            <p className="text-gray-500 mt-2">{subtitle}</p>
          </div>

          {children}

          <p className="text-center text-gray-400 text-xs mt-10">
            By continuing, you agree to TaskFlow's Terms of Service
            and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;