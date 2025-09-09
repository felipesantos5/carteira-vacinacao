import { useState } from "react";
import { Shield, Clock, AlertTriangle, Calendar, MapPin, Filter } from "lucide-react";

const AvailableVaccines = () => {
  const [filter, setFilter] = useState("all");

  const availableVaccines = [
    {
      id: 1,
      name: "COVID-19 (Reforço)",
      description: "Dose de reforço anual recomendada",
      priority: "alta",
      ageRange: "18+ anos",
      interval: "6 meses após última dose",
      location: "UBS Vila Madalena",
      distance: "1.2 km",
      nextAvailable: "Hoje",
      contraindications: ["Febre", "Alergia a componentes"],
      benefits: "Proteção contra variantes atuais",
    },
    {
      id: 2,
      name: "Hepatite A",
      description: "Proteção contra hepatite A",
      priority: "media",
      ageRange: "12+ meses",
      interval: "Dose única",
      location: "Centro de Saúde Pinheiros",
      distance: "2.8 km",
      nextAvailable: "Amanhã",
      contraindications: ["Gravidez", "Imunossupressão"],
      benefits: "Imunidade duradoura contra hepatite A",
    },
    {
      id: 3,
      name: "Meningocócica ACWY",
      description: "Prevenção de meningite meningocócica",
      priority: "alta",
      ageRange: "11-12 anos, 16-18 anos",
      interval: "Dose única com reforço",
      location: "Hospital das Clínicas",
      distance: "5.1 km",
      nextAvailable: "Segunda-feira",
      contraindications: ["Doença febril aguda"],
      benefits: "Proteção contra meningite grave",
    },
    {
      id: 4,
      name: "HPV",
      description: "Proteção contra papilomavírus humano",
      priority: "media",
      ageRange: "9-14 anos (meninas), 11-14 anos (meninos)",
      interval: "2 doses com 6 meses de intervalo",
      location: "UBS Jardim Paulista",
      distance: "3.4 km",
      nextAvailable: "Quarta-feira",
      contraindications: ["Gravidez", "Alergia severa"],
      benefits: "Prevenção de câncer cervical e verrugas genitais",
    },
    {
      id: 5,
      name: "Pneumocócica 23",
      description: "Proteção contra pneumonia pneumocócica",
      priority: "baixa",
      ageRange: "60+ anos, grupos de risco",
      interval: "Dose única",
      location: "Centro de Saúde Vila Olímpia",
      distance: "4.7 km",
      nextAvailable: "Sexta-feira",
      contraindications: ["Febre alta", "Doença aguda"],
      benefits: "Redução de pneumonia e complicações",
    },
  ];

  const getPriorityColor = (priority: string) => {
    const colors: { [key: string]: string } = {
      alta: "bg-red-100 text-red-800 border-red-200",
      media: "bg-yellow-100 text-yellow-800 border-yellow-200",
      baixa: "bg-blue-100 text-blue-800 border-blue-200",
    };
    return colors[priority];
  };

  const getPriorityIcon = (priority: string) => {
    return priority === "alta" ? "🔴" : priority === "media" ? "🟡" : "🔵";
  };

  const filteredVaccines = availableVaccines.filter((vaccine) => {
    if (filter === "all") return true;
    return vaccine.priority === filter;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Vacinas Disponíveis</h1>
          <p className="text-gray-600">Vacinas recomendadas para você baseadas no seu perfil</p>
        </div>

        {/* Vaccine Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredVaccines.map((vaccine) => (
            <div key={vaccine.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow relative">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{vaccine.name}</h3>
                  <p className="text-gray-600">{vaccine.description}</p>
                </div>
                <span className={`absolute right-4  px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(vaccine.priority)}`}>
                  {getPriorityIcon(vaccine.priority)} {vaccine.priority}
                </span>
              </div>

              {/* Details Grid */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield className="w-4 h-4" />
                  <span>
                    <strong>Faixa etária:</strong> {vaccine.ageRange}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>
                    <strong>Intervalo:</strong> {vaccine.interval}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>
                    <strong>Local:</strong> {vaccine.location} ({vaccine.distance})
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>
                    <strong>Disponível:</strong> {vaccine.nextAvailable}
                  </span>
                </div>
              </div>

              {/* Benefits */}
              <div className="bg-green-50 border border-green-100 rounded-lg p-3 mb-4">
                <div className="text-sm font-medium text-green-800 mb-1">Benefícios:</div>
                <div className="text-sm text-green-700">{vaccine.benefits}</div>
              </div>

              {/* Contraindications */}
              <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2 text-sm font-medium text-yellow-800 mb-1">
                  <AlertTriangle className="w-4 h-4" />
                  Contraindicações:
                </div>
                <div className="text-sm text-yellow-700">{vaccine.contraindications.join(", ")}</div>
              </div>

              {/* Action Button */}
              <a href="/agendamento" className="block cursor-pointer">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors">
                  Agendar Vacina
                </button>
              </a>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredVaccines.length === 0 && (
          <div className="text-center py-12">
            <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma vacina encontrada</h3>
            <p className="text-gray-600">Tente ajustar os filtros para ver mais opções</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AvailableVaccines;
