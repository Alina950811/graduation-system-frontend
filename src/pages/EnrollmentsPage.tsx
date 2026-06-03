import { useState, useRef } from "react";
import { Upload, FileText, CheckCircle, GraduationCap, Search } from "lucide-react";

// ─── TypeScript Interfaces ───────────────────────────────────────────────────
interface CourseRecord {
  semester: string;
  courseId: string;
  courseName: string;
  credits: number;
  grade: string;
  passed: boolean;
}
// TODO: 替換為 API 呼叫 → GET /enrollments
// const mockRecords = await fetch("/api/enrollments").then(r => r.json())
// ─── Mock Data ───────────────────────────────────────────────────────────────
const mockRecords: CourseRecord[] = [
  { semester: "112-2", courseId: "CS301", courseName: "資料庫管理", credits: 3, grade: "B+", passed: true },
  { semester: "112-2", courseId: "CS203", courseName: "資料結構", credits: 3, grade: "A-", passed: true },
  { semester: "112-2", courseId: "CS101", courseName: "計算機概論", credits: 3, grade: "A", passed: true },
  { semester: "112-1", courseId: "MA101", courseName: "微積分（一）", credits: 3, grade: "F", passed: false },
  { semester: "112-1", courseId: "CS202", courseName: "演算法", credits: 3, grade: "B", passed: true },
  { semester: "112-1", courseId: "CS211", courseName: "離散數學", credits: 3, grade: "A+", passed: true },
  { semester: "111-2", courseId: "ENG101", courseName: "英文（二）", credits: 2, grade: "B+", passed: true },
  { semester: "111-2", courseId: "CS105", courseName: "程式設計（二）", credits: 3, grade: "A", passed: true },
  { semester: "111-1", courseId: "CS103", courseName: "程式設計（一）", credits: 3, grade: "A-", passed: true },
  { semester: "111-1", courseId: "GE001", courseName: "邏輯與批判思考", credits: 2, grade: "B", passed: true },
];

const gradeColor = (passed: boolean, grade: string) => {
  if (!passed) return "text-rose-600 font-bold";
  if (grade.startsWith("A")) return "text-emerald-600 font-semibold";
  return "text-slate-600";
};

export default function EnrollmentsPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [search, setSearch] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = mockRecords.filter(
    (r) =>
      r.courseName.includes(search) ||
      r.courseId.toLowerCase().includes(search.toLowerCase()) ||
      r.semester.includes(search)
  );

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setUploaded(true);
  };

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
      {/* Nav */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
        <div className="bg-blue-600 rounded-xl p-2">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-800">修課紀錄管理</p>
          <p className="text-xs text-slate-400">Enrollment Records</p>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Upload Zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`
            border-2 border-dashed rounded-3xl p-10 text-center cursor-pointer transition-all duration-200
            ${isDragging
              ? "border-blue-500 bg-blue-50 scale-[1.01]"
              : uploaded
              ? "border-emerald-400 bg-emerald-50"
              : "border-slate-300 bg-white hover:border-blue-400 hover:bg-blue-50/50"
            }
          `}
        >
          <input ref={inputRef} type="file" accept=".csv" className="hidden" onChange={() => setUploaded(true)} />
          {uploaded ? (
            <>
              <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
              <p className="text-emerald-700 font-semibold text-lg">上傳成功！</p>
              <p className="text-emerald-600/70 text-sm mt-1">共 {mockRecords.length} 筆修課紀錄已匯入</p>
              <p className="text-slate-400 text-xs mt-3">最近上傳：2026-05-15</p>
            </>
          ) : (
            <>
              <div className={`w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-colors ${isDragging ? "bg-blue-100" : "bg-slate-100"}`}>
                <Upload className={`w-7 h-7 transition-colors ${isDragging ? "text-blue-500" : "text-slate-400"}`} />
              </div>
              <p className="text-slate-700 font-semibold text-lg">
                拖曳 CSV 或<span className="text-blue-600">點擊上傳</span>
              </p>
              <p className="text-slate-400 text-sm mt-1.5">UTF-8 編碼 · 從教務系統 / qrysub 匯出</p>
              <div className="mt-4 inline-flex items-center gap-2 bg-slate-100 rounded-full px-4 py-1.5">
                <FileText className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs text-slate-500">支援格式：.csv</span>
              </div>
            </>
          )}
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <span className="w-1 h-5 bg-blue-600 rounded-full inline-block" />
                歷史修課紀錄
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">共 {filtered.length} 筆</p>
            </div>
            <div className="relative max-w-xs w-full sm:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="搜尋課程名稱 / 課號..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-blue-400 transition-colors"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-800 text-white">
                  {["學期", "課號", "課程名稱", "學分", "成績"].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((row, i) => (
                  <tr
                    key={`${row.courseId}-${row.semester}`}
                    className={`border-b border-slate-100 hover:bg-blue-50/60 transition-colors ${i % 2 === 0 ? "bg-white" : "bg-slate-50/60"}`}
                  >
                    <td className="px-5 py-3.5 text-slate-500 text-xs font-mono">{row.semester}</td>
                    <td className="px-5 py-3.5 text-blue-600 font-mono font-medium text-xs">{row.courseId}</td>
                    <td className="px-5 py-3.5 text-slate-800 font-medium">{row.courseName}</td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="bg-slate-100 rounded-full px-2.5 py-0.5 text-slate-600 text-xs font-semibold">{row.credits}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1 ${gradeColor(row.passed, row.grade)}`}>
                        {!row.passed && (
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="15" y1="9" x2="9" y2="15" />
                            <line x1="9" y1="9" x2="15" y2="15" />
                          </svg>
                        )}
                        {row.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <FileText className="w-10 h-10 mx-auto mb-2 opacity-40" />
              <p>找不到符合條件的課程</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
