import { CheckCircle, Calendar, MapPin, Clock, Download, Share2, Home, Bell } from "lucide-react";

const SuccessPage = () => {
  const appointmentData = {
    id: "AG2024001234",
    vaccine: "COVID-19 (Reforço)",
    location: "UBS Vila Madalena",
    address: "Rua Harmonia, 123",
    date: "Hoje - 16/12/2024",
    time: "08:00",
    patient: "Maria Silva Santos",
    cpf: "123.456.789-00",
  };

  const handleDownloadPDF = () => {
    // Implementar download do comprovante
    console.log("Download PDF");
  };

  const handleShare = () => {
    // Implementar compartilhamento
    console.log("Compartilhar");
  };

  const handleAddToCalendar = () => {
    // Implementar adicionar ao calendário
    console.log("Adicionar ao calendário");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-2xl mx-auto p-4">
        {/* Success Animation */}
        <div className="text-center mb-8 pt-8">
          <div className="relative inline-block">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
            <div className="absolute inset-0 w-20 h-20 border-4 border-green-200 rounded-full animate-ping opacity-75"></div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Agendamento Confirmado!</h1>
          <p className="text-gray-600">Sua vacina foi agendada com sucesso</p>
        </div>

        {/* Appointment Details Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Detalhes do Agendamento</h2>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Confirmado</span>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Bell className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">{appointmentData.vaccine}</div>
                <div className="text-gray-600 text-sm">Protocolo: {appointmentData.id}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">{appointmentData.location}</div>
                <div className="text-gray-600 text-sm">{appointmentData.address}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">{appointmentData.date}</div>
                <div className="text-gray-600 text-sm">Às {appointmentData.time}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Chegue 15 minutos antes</div>
                <div className="text-gray-600 text-sm">Recomendado: 07:45</div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Info */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
          <h3 className="font-medium text-yellow-800 mb-3">📋 O que levar</h3>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Documento com foto (RG ou CNH)</li>
            <li>• Cartão do SUS ou CPF</li>
            <li>• Cartão de vacinação (se tiver)</li>
            <li>• Comprovante de agendamento</li>
          </ul>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            onClick={handleDownloadPDF}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            Baixar Comprovante
          </button>

          <button
            onClick={handleShare}
            className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium transition-colors"
          >
            <Share2 className="w-4 h-4" />
            Compartilhar
          </button>
        </div>

        {/* Calendar Integration */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Adicionar ao calendário</h3>
              <p className="text-gray-600 text-sm">Receba lembretes no seu celular</p>
            </div>
            <button
              onClick={handleAddToCalendar}
              className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
            >
              Adicionar
            </button>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <h3 className="font-medium text-blue-800 mb-3">🔔 Próximos passos</h3>
          <div className="text-sm text-blue-700 space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span>Você receberá um SMS de confirmação</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span>Lembrete será enviado 1 dia antes</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span>Chegue no horário para evitar filas</span>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
          <h3 className="font-medium text-gray-800 mb-2">Precisa de ajuda?</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <div>📞 Central de Atendimento: (11) 3456-7890</div>
            <div>⏰ Seg a Sex: 07:00 às 17:00</div>
            <div>📧 contato@saude.sp.gov.br</div>
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-3">
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
            <Home className="w-4 h-4" />
            Voltar ao Início
          </button>

          <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium transition-colors">
            Agendar Outra Vacina
          </button>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Agendamento realizado em {new Date().toLocaleString("pt-BR")}</p>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
