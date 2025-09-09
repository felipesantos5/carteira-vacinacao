import { Outlet, useNavigate } from "react-router-dom";
import Footer from "../components/footer";
import { useState } from "react";

function Layout() {
  const [activeTab, setActiveTab] = useState("profile");

  const navigate = useNavigate();

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    navigate(`/${tabId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <main className="">
        <Outlet />
      </main>
      <Footer activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}

export default Layout;
