import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import TodayPage from "./pages/TodayPage";
import DayPage from "./pages/DayPage";
import WeekPage from "./pages/Weekpage";
import MonthPage from "./pages/MonthPage";
import StatsPage from "./pages/StatsPage";

import DeadlinesPage from "./pages/DeadlinesPage";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<TodayPage />} />
        <Route path="/history/day" element={<DayPage />} />
        <Route path="/history/week" element={<WeekPage />} />
        <Route path="/history/month" element={<MonthPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/deadlines" element={<DeadlinesPage />} />
      </Route>
    </Routes>
  );
}

export default App;