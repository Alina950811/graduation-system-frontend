import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import EnrollmentsPage from "./pages/EnrollmentsPage";
import CreditCheckPage from "./pages/CreditCheckPage";
import RecommendationPage from "./pages/RecommendationPage";

type Page = "login" | "dashboard" | "enrollments" | "check" | "recommendation";

const navItems: { key: Page; label: string }[] = [
  { key: "login", label: "登入" },
  { key: "dashboard", label: "畢業進度" },
  { key: "enrollments", label: "修課紀錄" },
  { key: "check", label: "檢核明細" },
  { key: "recommendation", label: "補修推薦" },
];

function App() {
  const [currentPage, setCurrentPage] = useState<Page>("login");

  const renderPage = () => {
    switch (currentPage) {
      case "login": return <LoginPage />;
      case "dashboard": return <DashboardPage />;
      case "enrollments": return <EnrollmentsPage />;
      case "check": return <CreditCheckPage />;
      case "recommendation": return <RecommendationPage />;
    }
  };

  return (
    <div>
      {/* 預覽用導覽列 */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 border-t border-slate-700 flex justify-around px-2 py-2">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => setCurrentPage(item.key)}
            className={`text-xs px-3 py-2 rounded-lg transition-colors ${
              currentPage === item.key
                ? "bg-blue-600 text-white font-semibold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* 頁面內容，底部留空間給導覽列 */}
      <div className="pb-16">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;