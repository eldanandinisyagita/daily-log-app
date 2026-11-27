import { Outlet } from "react-router-dom";
import Header from "../components/layout/Header";

function MainLayout() {
  return (
    <div className="app min-h-screen bg-base font-sans text-ivory">
        <Header />
        <Outlet />
      </div>
  );
}

export default MainLayout;