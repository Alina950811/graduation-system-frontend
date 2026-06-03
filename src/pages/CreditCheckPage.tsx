import { CheckCircle, XCircle, AlertCircle, GraduationCap } from "lucide-react";

// ─── TypeScript Interfaces ───────────────────────────────────────────────────
type RuleStatus = "passed" | "failed" | "warning";

interface GraduationRule {
  id: string;
  title: string;
  ruleType: string;
  status: RuleStatus;
  current: number | null;
  required: number | null;
  unit: string;
  note?: string;
}
// TODO: 替換為 API 呼叫 → GET /credit-check/detail
// const rules = await fetch("/api/credit-check/detail").then(r => r.json())
// ─── Mock Data ───────────────────────────────────────────────────────────────
const rules: GraduationRule[] = [
  { id: "R01", title: "系必修課全數通過", ruleType: "REQUIRED_ALL", status: "passed", current: 12, required: 12, unit: "門" },
  { id: "R02", title: "系選修學分 ≥ 18", ruleType: "MIN_CREDITS", status: "failed", current: 6, required: 18, unit: "學分" },
  { id: "R03", title: "通識學分 ≥ 28", ruleType: "MIN_CREDITS", status: "warning", current: 22, required: 28, unit: "學分" },
  { id: "R04", title: "體育 4 學期", ruleType: "MIN_COURSES", status: "passed", current: 4, required: 4, unit: "學期" },
  { id: "R05", title: "自由選修學分 ≥ 24", ruleType: "MIN_CREDITS", status: "failed", current: 8, required: 24, unit: "學分" },
  { id: "R06", title: "英文課程 ≥ 8 學分", ruleType: "MIN_CREDITS", status: "passed", current: 8, required: 8, unit: "學分" },
  { id: "R07", title: "英文檢定門檻", ruleType: "CERTIFICATION", status: "warning", current: null, required: null, unit: "", note: "未上傳成績單" },
  { id: "R08", title: "服務學習課程", ruleType: "REQUIRED_ALL", status: "passed", current: 1, required: 1, unit: "門" },
];

const statusConfig: Record<RuleStatus, {
  icon: React.ReactNode;
  bg: string;
  border: string;
  badge: string;
  label: string;
}> = {
  passed: {
    icon: <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />,
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    badge: "bg-emerald-100 text-emerald-700",
    label: "已達成",
  },
  failed: {
    icon: <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />,
    bg: "bg-rose-50",
    border: "border-rose-200",
    badge: "bg-rose-100 text-rose-700",
    label: "未達標",
  },
  warning: {
    icon: <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />,
    bg: "bg-amber-50",
    border: "border-amber-200",
    badge: "bg-amber-100 text-amber-700",
    label: "待確認",
  },
};

export default function CreditCheckPage() {
  const passed = rules.filter((r) => r.status === "passed").length;
  const pending = rules.filter((r) => r.status !== "passed").length;

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
      {/* Nav */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
        <div className="bg-blue-600 rounded-xl p-2">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-800">畢業檢核明細</p>
          <p className="text-xs text-slate-400">Credit Check Detail</p>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Header */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-800">畢業檢核明細</h1>
              <p className="text-slate-400 text-sm mt-1">
                {rules.length} 項規則 · {passed} 達成 / {pending} 待補
              </p>
            </div>
            <div className="flex gap-3">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-black text-emerald-600">{passed}</p>
                <p className="text-xs text-emerald-600/70">達成</p>
              </div>
              <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-black text-rose-500">{pending}</p>
                <p className="text-xs text-rose-500/70">待補</p>
              </div>
            </div>
          </div>

          {/* Overall progress strip */}
          <div className="mt-5">
            <div className="bg-slate-100 rounded-full h-3 overflow-hidden flex gap-0.5">
              {rules.map((r) => (
                <div
                  key={r.id}
                  className={`flex-1 h-full rounded-full transition-colors ${
                    r.status === "passed" ? "bg-emerald-500" : r.status === "warning" ? "bg-amber-400" : "bg-rose-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Rules List */}
        <div className="space-y-3">
          {rules.map((rule) => {
            const cfg = statusConfig[rule.status];
            const gap = rule.current !== null && rule.required !== null ? rule.required - rule.current : 0;
            const pct = rule.current !== null && rule.required !== null
              ? Math.min(100, Math.round((rule.current / rule.required) * 100))
              : null;

            return (
              <div
                key={rule.id}
                className={`${cfg.bg} border ${cfg.border} rounded-2xl p-4 sm:p-5`}
              >
                <div className="flex items-start gap-3">
                  {cfg.icon}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-semibold text-slate-800">{rule.title}</span>
                      <span className={`text-xs rounded-full px-2 py-0.5 font-medium ${cfg.badge}`}>
                        {cfg.label}
                      </span>
                      <span className="text-xs bg-slate-100 text-slate-500 rounded-full px-2 py-0.5 font-mono">
                        {rule.ruleType}
                      </span>
                    </div>

                    {rule.note ? (
                      <p className="text-sm text-amber-700">{rule.note}</p>
                    ) : rule.current !== null && rule.required !== null ? (
                      <>
                        <p className="text-sm text-slate-600">
                          <span className="font-semibold text-slate-800">{rule.current}</span>
                          {" / "}{rule.required} {rule.unit}
                          {gap > 0 && (
                            <span className="ml-2 text-rose-500 text-xs font-semibold">
                              差 {gap} {rule.unit}
                            </span>
                          )}
                        </p>
                        {pct !== null && (
                          <div className="mt-2 bg-white/60 rounded-full h-1.5 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                rule.status === "passed" ? "bg-emerald-500" : rule.status === "warning" ? "bg-amber-400" : "bg-rose-400"
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        )}
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
