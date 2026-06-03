import { useState } from "react";
import { GraduationCap, Search, CheckCircle, PartyPopper, BookMarked } from "lucide-react";

// ─── TypeScript Interfaces ───────────────────────────────────────────────────
interface RecommendationCourse {
  courseId: string;
  courseName: string;
  category: "專業必修" | "專業選修";
  credits: number;
  passRateHigh: boolean;  // true = 通過率高, false = 通過率低
  passRatePct: number;
}
// TODO: 替換為 API 呼叫 → GET /recommendations/{studentId}
// const mockRecommendations = await fetch(`/api/recommendations/${studentId}`).then(r => r.json())
// ─── Mock Data ───────────────────────────────────────────────────────────────
const mockRecommendations: RecommendationCourse[] = [
  { courseId: "REQ07", courseName: "資料結構", category: "專業必修", credits: 3, passRateHigh: false, passRatePct: 33 },
  { courseId: "REQ11", courseName: "作業系統", category: "專業必修", credits: 3, passRateHigh: false, passRatePct: 33 },
  { courseId: "REQ09", courseName: "程式能力檢定", category: "專業必修", credits: 3, passRateHigh: true, passRatePct: 100 },
  { courseId: "ELE17", courseName: "計算機網路", category: "專業選修", credits: 3, passRateHigh: true, passRatePct: 100 },
  { courseId: "ELE21", courseName: "軟體工程概論", category: "專業選修", credits: 3, passRateHigh: true, passRatePct: 100 },
];

type UIState = "idle" | "hasRecommendations" | "noMissing";

export default function RecommendationPage() {
  const [studentId, setStudentId] = useState("");
  const [uiState, setUIState] = useState<UIState>("idle");
  const [displayId, setDisplayId] = useState("");

  const handleSubmit = () => {
    if (!studentId.trim()) return;
    setDisplayId(studentId.trim());
    // Simulate: P001 has no missing, others get recommendations
    setUIState(studentId.trim() === "P001" ? "noMissing" : "hasRecommendations");
  };

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
      {/* Nav */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
        <div className="bg-blue-600 rounded-xl p-2">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-800">補修學分推薦系統</p>
          <p className="text-xs text-slate-400">Course Recommendation</p>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Page Title */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 rounded-2xl p-3">
            <BookMarked className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">補修學分推薦系統</h1>
            <p className="text-sm text-slate-400">依缺漏類別與同儕通過率排序推薦課程</p>
          </div>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <p className="text-sm font-semibold text-slate-600 mb-3">請輸入學號</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder="例如：P002"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-blue-400 focus:bg-white transition-all"
              />
            </div>
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl px-6 py-3 text-sm transition-colors active:scale-95 whitespace-nowrap"
            >
              取得推薦清單
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-3">
            💡 試試輸入 <code className="bg-slate-100 px-1.5 py-0.5 rounded text-blue-600">P002</code> 或 <code className="bg-slate-100 px-1.5 py-0.5 rounded text-blue-600">P001</code>
          </p>
        </div>

        {/* Status Messages */}
        {uiState === "hasRecommendations" && (
          <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl px-5 py-4">
            <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
            <p className="text-emerald-700 font-medium text-sm">
              成功為 <span className="font-bold">{displayId}</span> 產生推薦清單！共 {mockRecommendations.length} 門課程。
            </p>
          </div>
        )}
        {uiState === "noMissing" && (
          <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl px-5 py-4">
            <PartyPopper className="w-5 h-5 text-emerald-500 flex-shrink-0" />
            <p className="text-emerald-700 font-medium text-sm">
              🎉 該學生目前沒有缺漏學分，無需補修推薦！
            </p>
          </div>
        )}

        {/* Recommendations Table */}
        {uiState === "hasRecommendations" && (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <span className="w-1 h-5 bg-blue-600 rounded-full inline-block" />
                推薦補修課程清單
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">依同儕通過率由高至低排序</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    {["課號 (ID)", "課程名稱", "類別", "學分", "難易度判定"].map((h) => (
                      <th key={h} className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mockRecommendations.map((course, i) => (
                    <tr
                      key={course.courseId}
                      className={`border-b border-slate-100 hover:bg-blue-50/50 transition-colors ${i % 2 === 0 ? "bg-white" : "bg-slate-50/60"}`}
                    >
                      <td className="px-5 py-3.5 font-mono text-blue-600 font-medium text-xs">{course.courseId}</td>
                      <td className="px-5 py-3.5 font-medium text-slate-800">{course.courseName}</td>
                      <td className="px-5 py-3.5">
                        <span className={`text-xs rounded-full px-2.5 py-1 font-semibold ${
                          course.category === "專業必修"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-violet-100 text-violet-700"
                        }`}>
                          {course.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        <span className="bg-slate-100 rounded-full px-2.5 py-0.5 text-slate-600 text-xs font-semibold">{course.credits}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs rounded-full px-3 py-1 font-semibold whitespace-nowrap ${
                            course.passRateHigh
                              ? "bg-emerald-500 text-white"
                              : "bg-rose-500 text-white"
                          }`}>
                            {course.passRateHigh ? "通過率高" : "通過率低"}
                          </span>
                          <span className="text-xs text-slate-400">{course.passRatePct}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex flex-wrap gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                通過率高：同儕通過率 ≥ 60%
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                通過率低：同儕通過率 &lt; 60%
              </div>
            </div>
          </div>
        )}

        {uiState === "idle" && (
          <div className="text-center py-16 text-slate-300">
            <GraduationCap className="w-14 h-14 mx-auto mb-3 opacity-40" />
            <p className="text-slate-400 text-sm">輸入學號以取得個人化補修推薦</p>
          </div>
        )}
      </div>
    </div>
  );
}
