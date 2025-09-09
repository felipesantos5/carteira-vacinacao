import { User, Calendar, MapPin, CalendarDays } from "lucide-react";

const Footer = ({ activeTab = "home", onTabChange }: { activeTab?: string; onTabChange?: (tabId: string) => void }) => {
  const tabs = [
    {
      id: "agendamento",
      label: "Agendamento",
      icon: CalendarDays,
      path: "/",
    },
    {
      id: "vacinas-disponiveis",
      label: "Vacinas",
      icon: Calendar,
      path: "/vacinas-disponiveis",
    },
    {
      id: "mapa",
      label: "Mapa",
      icon: MapPin,
      path: "/mapa",
    },
    {
      id: "perfil",
      label: "Perfil",
      icon: User,
      path: "/perfil",
    },
  ];

  const handleTabClick = (tabId: string) => {
    if (onTabChange) {
      onTabChange(tabId);
    }
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="max-w-md mx-auto">
        <nav className="flex items-center justify-around py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`flex flex-col items-center justify-center py-2 px-3 min-w-0 flex-1 transition-colors ${
                  isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <div className={`p-1 rounded-lg transition-colors ${isActive ? "bg-blue-50" : ""}`}>
                  <Icon className={`w-6 h-6 ${isActive ? "text-blue-600" : "text-gray-500"}`} />
                </div>
                <span className={`text-xs font-medium mt-1 ${isActive ? "text-blue-600" : "text-gray-500"}`}>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
