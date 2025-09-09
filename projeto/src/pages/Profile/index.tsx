import { Calendar, MapPin, Shield, Clock } from "lucide-react";
import profilePhoto from "../../assets/person.jpg";

const UserProfile = () => {
  const user = {
    name: "Maria Silva Santos",
    birthDate: "15/03/1985",
    birthPlace: "São Paulo, SP",
    avatar: profilePhoto,
    vaccines: [
      {
        id: 1,
        name: "COVID-19 (Pfizer)",
        date: "12/01/2024",
        nextDose: "12/07/2024",
        status: "completa",
        batch: "ABC123",
      },
      {
        id: 2,
        name: "Influenza",
        date: "05/04/2024",
        nextDose: "05/04/2025",
        status: "completa",
        batch: "FLU456",
      },
      {
        id: 3,
        name: "Hepatite B",
        date: "20/02/2024",
        nextDose: "20/08/2024",
        status: "pendente",
        batch: "HEP789",
      },
      {
        id: 4,
        name: "Tétano",
        date: "10/11/2023",
        nextDose: "10/11/2033",
        status: "completa",
        batch: "TET321",
      },
    ],
  };

  const getStatusColor = (status: string) => {
    return status === "completa" ? "bg-green-100 text-green-800 border-green-200" : "bg-yellow-100 text-yellow-800 border-yellow-200";
  };

  const getStatusIcon = (status: string) => {
    return status === "completa" ? "✓" : "⏳";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Profile */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex items-start gap-6">
            <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full object-cover border-4 border-blue-100" />
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{user.name}</h1>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{user.birthDate}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{user.birthPlace}</span>
                </div>
              </div>
            </div>
            {/* <div className="text-right">
              <div className="bg-blue-50 px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{user.vaccines.length}</div>
                <div className="text-sm text-blue-600">Vacinas</div>
              </div>
            </div> */}
          </div>
        </div>

        {/* Vaccine History */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900">Histórico de Vacinas</h2>
          </div>

          <div className="space-y-4">
            {user.vaccines.map((vaccine) => (
              <div key={vaccine.id} className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{vaccine.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(vaccine.status)}`}>
                        {getStatusIcon(vaccine.status)} {vaccine.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>Aplicada em: {vaccine.date}</span>
                      </div>
                      <div>
                        <span className="font-medium">Próxima dose:</span> {vaccine.nextDose}
                      </div>
                      <div>
                        <span className="font-medium">Lote:</span> {vaccine.batch}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-green-50 border border-green-100 rounded-xl p-4">
            <div className="text-2xl font-bold text-green-600">{user.vaccines.filter((v) => v.status === "completa").length}</div>
            <div className="text-green-700 font-medium">Completas</div>
          </div>

          <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-4">
            <div className="text-2xl font-bold text-yellow-600">{user.vaccines.filter((v) => v.status === "pendente").length}</div>
            <div className="text-yellow-700 font-medium">Pendentes</div>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
            <div className="text-2xl font-bold text-blue-600">100%</div>
            <div className="text-blue-700 font-medium">Cobertura</div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default UserProfile;
