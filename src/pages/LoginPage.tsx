import { useState } from "react";
import { GraduationCap, User, Lock, ChevronRight, Shield } from "lucide-react";

export default function LoginPage() {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/5 rounded-full border border-blue-800/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/5 rounded-full border border-blue-800/20" />
        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* University badge */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-400/20 rounded-full px-4 py-2">
            <Shield className="w-4 h-4 text-blue-400" />
            <span className="text-blue-300 text-sm font-medium tracking-wider" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
              國立政治大學 · 資訊科學系
            </span>
          </div>
        </div>

        {/* Main card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/40">
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-4 shadow-lg shadow-blue-500/30">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Noto Sans TC', sans-serif", letterSpacing: "0.02em" }}>
              畢業學分檢核系統
            </h1>
            <p className="text-blue-300/70 text-sm tracking-widest uppercase" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
              Graduation Credit Verification
            </p>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
            <span className="text-blue-400/50 text-xs tracking-widest">STUDENT LOGIN</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div className="group">
              <label className="block text-xs font-semibold text-blue-300/70 mb-2 ml-1 tracking-wider uppercase">
                學號 Student ID
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400/50 group-focus-within:text-blue-400 transition-colors" />
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="例如：111703001"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-white/20 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all duration-200"
                  style={{ fontFamily: "'Noto Sans TC', sans-serif" }}
                />
              </div>
            </div>

            <div className="group">
              <label className="block text-xs font-semibold text-blue-300/70 mb-2 ml-1 tracking-wider uppercase">
                密碼 Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400/50 group-focus-within:text-blue-400 transition-colors" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="請輸入密碼"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-white/20 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all duration-200"
                  style={{ fontFamily: "'Noto Sans TC', sans-serif" }}
                />
              </div>
            </div>

            <button
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full mt-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 disabled:opacity-70 text-white font-semibold rounded-xl py-3.5 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 transition-all duration-200 active:scale-[0.98]"
              style={{ fontFamily: "'Noto Sans TC', sans-serif" }}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  驗證中...
                </>
              ) : (
                <>
                  登入
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          <p className="text-center text-white/20 text-xs mt-6" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
            如有問題請洽系辦 ·&nbsp;
            <span className="text-blue-400/50 hover:text-blue-400 cursor-pointer transition-colors">忘記密碼？</span>
          </p>
        </div>

        <p className="text-center text-white/15 text-xs mt-6" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
          © 2026 資料庫管理期末專題 · DBMS Final Project
        </p>
      </div>
    </div>
  );
}
