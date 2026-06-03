import { GraduationCap, BookOpen, AlertTriangle, Calendar, TrendingUp } from "lucide-react";

// ─── TypeScript Interfaces ───────────────────────────────────────────────────
interface StudentInfo {
  name: string;
  department: string;
  admissionYear: string;
  currentSemester: string;
  earnedCredits: number;
  requiredCredits: number;
  missingRequired: number;
}

interface CategoryProgress {
  label: string;
  earned: number;
  required: number;
  colorClass: string;
  trackClass: string;
}
// TODO: 替換為 API 呼叫 → GET /credit-check/me
// const { student, categories } = await fetch("/api/credit-check/me").then(r => r.json())
// ─── Mock Data ───────────────────────────────────────────────────────────────
const student: StudentInfo = {
  name: "王同學",
  department: "資科系",
  admissionYear: "111",
  currentSemester: "112-2",
  earnedCredits: 89,
  requiredCredits: 128,
  missingRequired: 3,
};

const categories: CategoryProgress[] = [
  { label: "系必修", earned: 32, required: 40, colorClass: "bg-blue-600", trackClass: "bg-blue-100" },
  { label: "通識教育", earned: 22, required: 28, colorClass: "bg-violet-500", trackClass: "bg-violet-100" },
  { label: "系選修", earned: 18, required: 24, colorClass: "bg-cyan-500", trackClass: "bg-cyan-100" },
  { label: "體育", earned: 3, required: 4, colorClass: "bg-emerald-500", trackClass: "bg-emerald-100" },
  { label: "英文課程", earned: 6, required: 8, colorClass: "bg-amber-500", trackClass: "bg-amber-100" },
  { label: "自由選修", earned: 8, required: 24, colorClass: "bg-rose-500", trackClass: "bg-rose-100" },
];

export default function DashboardPage() {
  const overallPct = Math.round((student.earnedCredits / student.requiredCredits) * 100);
  const missingCredits = student.requiredCredits - student.earnedCredits;

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
      {/* Top Nav */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 rounded-xl p-2">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">畢業學分檢核系統</p>
            <p className="text-xs text-slate-400 italic">Graduation Credit Verification</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:block text-sm text-slate-500">{student.department} · {student.admissionYear} 入學</span>
          <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
            {student.name[0]}
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Welcome + Overall Progress */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-3xl p-6 sm:p-8 text-white shadow-lg shadow-blue-200">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div>
              <p className="text-blue-200 text-sm mb-1">歡迎回來</p>
              <h1 className="text-2xl sm:text-3xl font-bold">{student.name}，你好 👋</h1>
              <p className="text-blue-200 mt-1 text-sm">{student.department} · {student.admissionYear} 入學</p>
            </div>
            <div className="flex-shrink-0 bg-white/20 backdrop-blur rounded-2xl px-5 py-3 text-center">
              <p className="text-4xl font-black">{overallPct}%</p>
              <p className="text-blue-200 text-xs mt-0.5">整體完成度</p>
            </div>
          </div>

          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-sm text-blue-200 mb-2">
              <span>畢業進度</span>
              <span>{student.earnedCredits} / {student.requiredCredits} 學分</span>
            </div>
            <div className="bg-white/20 rounded-full h-4 overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-1000 relative"
                style={{ width: `${overallPct}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-white opacity-60 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              icon: <BookOpen className="w-5 h-5 text-blue-600" />,
              value: `${student.earnedCredits}`,
              sub: `/ ${student.requiredCredits}`,
              label: "已修通過學分",
              bg: "bg-blue-50",
              border: "border-blue-100",
            },
            {
              icon: <TrendingUp className="w-5 h-5 text-rose-500" />,
              value: `${missingCredits}`,
              sub: "學分",
              label: "尚缺學分",
              bg: "bg-rose-50",
              border: "border-rose-100",
            },
            {
              icon: <AlertTriangle className="w-5 h-5 text-amber-500" />,
              value: `${student.missingRequired}`,
              sub: "門",
              label: "缺必修課",
              bg: "bg-amber-50",
              border: "border-amber-100",
            },
            {
              icon: <Calendar className="w-5 h-5 text-emerald-600" />,
              value: student.currentSemester,
              sub: "",
              label: "當前學期",
              bg: "bg-emerald-50",
              border: "border-emerald-100",
            },
          ].map((card) => (
            <div
              key={card.label}
              className={`${card.bg} border ${card.border} rounded-2xl p-4 sm:p-5`}
            >
              <div className="mb-3">{card.icon}</div>
              <p className="text-2xl sm:text-3xl font-black text-slate-800">
                {card.value}
                <span className="text-base font-semibold text-slate-400 ml-1">{card.sub}</span>
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">{card.label}</p>
            </div>
          ))}
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <h2 className="text-base font-bold text-slate-800 mb-5 flex items-center gap-2">
            <span className="w-1 h-5 bg-blue-600 rounded-full inline-block" />
            各類別學分進度
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {categories.map((cat) => {
              const pct = Math.round((cat.earned / cat.required) * 100);
              const done = pct >= 100;
              return (
                <div key={cat.label} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
                      {done && (
                        <svg className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {cat.label}
                    </span>
                    <span className="text-xs text-slate-400">
                      <span className={`font-semibold ${done ? "text-emerald-600" : "text-slate-700"}`}>{cat.earned}</span>
                      {" / "}{cat.required} 學分
                    </span>
                  </div>
                  <div className={`${cat.trackClass} rounded-full h-2.5 overflow-hidden`}>
                    <div
                      className={`${cat.colorClass} h-full rounded-full transition-all duration-700`}
                      style={{ width: `${Math.min(pct, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
