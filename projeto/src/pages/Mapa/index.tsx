import React, { useState } from "react";
import { MapPin, Navigation, Clock, Phone, Star, X } from "lucide-react";

const MapPage = () => {
  const [selectedPin, setSelectedPin] = useState<any>(null);

  const healthCenters = [
    {
      id: 1,
      name: "UBS Vila Madalena",
      address: "Rua Harmonia, 123",
      distance: "1.2 km",
      rating: 4.5,
      openHours: "07:00 - 17:00",
      phone: "(11) 3456-7890",
      vaccines: ["COVID-19", "Influenza"],
      position: { x: 25, y: 35 },
    },
    {
      id: 2,
      name: "Centro de Saúde Pinheiros",
      address: "Av. Rebouças, 456",
      distance: "2.8 km",
      rating: 4.2,
      openHours: "08:00 - 18:00",
      phone: "(11) 3789-0123",
      vaccines: ["Hepatite A", "HPV"],
      position: { x: 45, y: 25 },
    },
    {
      id: 3,
      name: "Hospital das Clínicas",
      address: "Av. Dr. Enéas, 255",
      distance: "5.1 km",
      rating: 4.8,
      openHours: "24 horas",
      phone: "(11) 2661-0000",
      vaccines: ["Meningocócica", "HPV"],
      position: { x: 70, y: 60 },
    },
    {
      id: 4,
      name: "UBS Jardim Paulista",
      address: "Rua Augusta, 789",
      distance: "3.4 km",
      rating: 4.0,
      openHours: "07:00 - 16:00",
      phone: "(11) 3012-3456",
      vaccines: ["HPV", "COVID-19"],
      position: { x: 55, y: 45 },
    },
    {
      id: 5,
      name: "Centro de Saúde Vila Olímpia",
      address: "Rua Funchal, 321",
      distance: "4.7 km",
      rating: 4.3,
      openHours: "08:00 - 17:00",
      phone: "(11) 3845-6789",
      vaccines: ["Influenza", "Tétano"],
      position: { x: 80, y: 30 },
    },
  ];

  const handlePinClick = (center: any) => {
    setSelectedPin(selectedPin?.id === center.id ? null : center);
  };

  const closeModal = () => {
    setSelectedPin(null);
  };

  return (
    <div>
      <div className="max-w-4xl mx-auto p-4">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Postos de Saúde</h1>
          <p className="text-gray-600">Encontre o posto mais próximo para suas vacinas</p>
        </div>

        {/* Map Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="relative w-full h-96 bg-gradient-to-br from-green-100 via-blue-50 to-green-50 rounded-xl overflow-hidden">
            {/* SVG Map Background */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Ruas principais */}
              <path d="M10,20 L90,25" stroke="#e5e7eb" strokeWidth="0.5" />
              <path d="M15,40 L85,45" stroke="#e5e7eb" strokeWidth="0.5" />
              <path d="M20,60 L80,65" stroke="#e5e7eb" strokeWidth="0.5" />
              <path d="M25,80 L75,85" stroke="#e5e7eb" strokeWidth="0.5" />

              {/* Ruas verticais */}
              <path d="M30,10 L35,90" stroke="#e5e7eb" strokeWidth="0.5" />
              <path d="M50,15 L55,85" stroke="#e5e7eb" strokeWidth="0.5" />
              <path d="M70,10 L75,90" stroke="#e5e7eb" strokeWidth="0.5" />

              {/* Áreas verdes (parques) */}
              <circle cx="20" cy="70" r="8" fill="#dcfce7" opacity="0.7" />
              <circle cx="75" cy="20" r="6" fill="#dcfce7" opacity="0.7" />

              {/* Rio/água */}
              <path d="M0,85 Q25,80 50,85 T100,85 L100,100 L0,100 Z" fill="#dbeafe" opacity="0.6" />
            </svg>

            {/* Health Center Pins */}
            {healthCenters.map((center) => (
              <div
                key={center.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={{
                  left: `${center.position.x}%`,
                  top: `${center.position.y}%`,
                }}
                onClick={() => handlePinClick(center)}
              >
                <div className={`relative transition-all duration-200 ${selectedPin?.id === center.id ? "scale-125" : "hover:scale-110"}`}>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
                      selectedPin?.id === center.id ? "bg-blue-600 text-white" : "bg-white text-blue-600 border-2 border-blue-600"
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}

            {/* User Location */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg">
                <div className="w-8 h-8 bg-red-500 rounded-full opacity-30 absolute -top-2 -left-2 animate-ping"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Health Centers List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Postos Próximos</h2>
          {healthCenters.map((center) => (
            <div
              key={center.id}
              className={`bg-white rounded-xl shadow-sm border p-4 cursor-pointer transition-all ${
                selectedPin?.id === center.id ? "border-blue-200 bg-blue-50" : "border-gray-100 hover:shadow-md"
              }`}
              onClick={() => handlePinClick(center)}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-gray-900">{center.name}</h3>
                  <p className="text-gray-600 text-sm">{center.address}</p>
                </div>
                <div className="text-right">
                  <div className="text-blue-600 font-medium">{center.distance}</div>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>{center.rating}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{center.openHours}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  <span>{center.phone}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {center.vaccines.map((vaccine) => (
                  <span key={vaccine} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-lg text-xs">
                    {vaccine}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      {selectedPin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">{selectedPin.name}</h3>
              <button onClick={closeModal} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              {/* Basic Info */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900">{selectedPin.address}</div>
                    <div className="text-blue-600 font-medium">{selectedPin.distance} de distância</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">Horário de funcionamento</div>
                    <div className="text-gray-600">{selectedPin.openHours}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">Telefone</div>
                    <div className="text-gray-600">{selectedPin.phone}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <div>
                    <div className="font-medium text-gray-900">Avaliação</div>
                    <div className="text-gray-600">{selectedPin.rating}/5 estrelas</div>
                  </div>
                </div>
              </div>

              {/* Vaccines Section */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="font-medium text-gray-900 mb-3">Vacinas disponíveis</h4>
                <div className="grid grid-cols-1 gap-2">
                  {selectedPin.vaccines.map((vaccine: any) => (
                    <div key={vaccine} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                      <span className="font-medium text-gray-900">{vaccine}</span>
                      <span className="text-green-600 text-sm">Disponível</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-gray-100 pt-4 space-y-3">
                <a href="/agendamento" className="mb-3 block cursor-pointer">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors">
                    Agendar Vacina
                  </button>
                </a>
                <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors">
                  Ver Rotas no Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapPage;
