import React, { useState } from "react";
import { Calendar, Clock, MapPin, User, Shield, ChevronDown, Check, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface vaccines {
  id: number;
  name: string;
  description: string;
  priority: string;
}

const BookingPage = () => {
  const [step, setStep] = useState(1);
  const [selectedVaccine, setSelectedVaccine] = useState<vaccines | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<any>(null);
  const [selectedTime, setSelectedTime] = useState<any>(null);
  const [personalInfo, setPersonalInfo] = useState({
    name: "Maria Silva Santos",
    cpf: "123.456.789-00",
    phone: "(11) 99999-9999",
    email: "maria@email.com",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const vaccines = [
    {
      id: 1,
      name: "COVID-19 (Reforço)",
      description: "Dose de reforço anual",
      priority: "alta",
    },
    {
      id: 2,
      name: "Influenza",
      description: "Vacina contra gripe",
      priority: "media",
    },
    {
      id: 3,
      name: "Hepatite A",
      description: "Proteção contra hepatite A",
      priority: "media",
    },
  ];

  const locations = [
    {
      id: 1,
      name: "UBS Vila Madalena",
      address: "Rua Harmonia, 123",
      distance: "1.2 km",
    },
    {
      id: 2,
      name: "Centro de Saúde Pinheiros",
      address: "Av. Rebouças, 456",
      distance: "2.8 km",
    },
    {
      id: 3,
      name: "UBS Jardim Paulista",
      address: "Rua Augusta, 789",
      distance: "3.4 km",
    },
  ];

  const dates = [
    { id: 1, date: "2024-12-16", day: "Hoje", available: true },
    { id: 2, date: "2024-12-17", day: "Amanhã", available: true },
    { id: 3, date: "2024-12-18", day: "Qua, 18", available: true },
    { id: 4, date: "2024-12-19", day: "Qui, 19", available: false },
    { id: 5, date: "2024-12-20", day: "Sex, 20", available: true },
  ];

  const timeSlots = [
    { id: 1, time: "08:00", available: true },
    { id: 2, time: "08:30", available: true },
    { id: 3, time: "09:00", available: false },
    { id: 4, time: "09:30", available: true },
    { id: 5, time: "10:00", available: true },
    { id: 6, time: "10:30", available: true },
    { id: 7, time: "14:00", available: true },
    { id: 8, time: "14:30", available: false },
    { id: 9, time: "15:00", available: true },
    { id: 10, time: "15:30", available: true },
  ];

  const nextStep = () => {
    if (step < 5) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return selectedVaccine;
      case 2:
        return selectedLocation;
      case 3:
        return selectedDate;
      case 4:
        return selectedTime;
      default:
        return true;
    }
  };

  const handleConfirmAppointment = async () => {
    setIsSubmitting(true);

    try {
      // Simula API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Dados do agendamento para passar para próxima tela
      const appointmentData = {
        id: `AG${Date.now()}`,
        vaccine: selectedVaccine,
        location: selectedLocation,
        date: selectedDate,
        time: selectedTime,
        patient: personalInfo,
      };

      // Navegar para tela de sucesso
      // Opção 1: React Router
      navigate("/sucesso", { state: { appointmentData } });

      // Opção 2: Callback prop
      // onAppointmentSuccess?.(appointmentData);

      // Opção 3: Estado global (Context/Redux)
      // setGlobalAppointment(appointmentData);
    } catch (error) {
      console.error("Erro ao agendar:", error);
      // Mostrar erro para usuário
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderNavigationButtons = () => (
    <div className="flex gap-3">
      {step < 5 ? (
        <button
          onClick={nextStep}
          disabled={!canProceed()}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
            canProceed() ? "bg-blue-600 hover:bg-blue-700 text-white" : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          Continuar
        </button>
      ) : (
        <button
          onClick={handleConfirmAppointment}
          disabled={isSubmitting}
          className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Confirmando...
            </>
          ) : (
            "Confirmar Agendamento"
          )}
        </button>
      )}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Escolha a vacina</h2>
      {vaccines.map((vaccine) => (
        <div
          key={vaccine.id}
          onClick={() => setSelectedVaccine(vaccine as any)}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            selectedVaccine?.id === vaccine.id ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">{vaccine.name}</h3>
              <p className="text-gray-600 text-sm">{vaccine.description}</p>
            </div>
            <div
              className={`w-5 h-5 rounded-full border-2 ${selectedVaccine?.id === vaccine.id ? "border-blue-500 bg-blue-500" : "border-gray-300"}`}
            >
              {selectedVaccine?.id === vaccine.id && <Check className="w-3 h-3 text-white m-0.5" />}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Escolha o local</h2>
      {locations.map((location) => (
        <div
          key={location.id}
          onClick={() => setSelectedLocation(location)}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            selectedLocation?.id === location.id ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">{location.name}</h3>
              <p className="text-gray-600 text-sm">{location.address}</p>
              <p className="text-blue-600 text-sm font-medium">{location.distance}</p>
            </div>
            <div
              className={`w-5 h-5 rounded-full border-2 ${selectedLocation?.id === location.id ? "border-blue-500 bg-blue-500" : "border-gray-300"}`}
            >
              {selectedLocation?.id === location.id && <Check className="w-3 h-3 text-white m-0.5" />}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Escolha a data</h2>
      <div className="grid grid-cols-2 gap-3">
        {dates.map((date) => (
          <button
            key={date.id}
            onClick={() => date.available && setSelectedDate(date)}
            disabled={!date.available}
            className={`p-4 rounded-xl border text-center transition-all ${
              !date.available
                ? "border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed"
                : selectedDate?.id === date.id
                ? "border-blue-500 bg-blue-50 text-blue-700"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="font-medium">{date.day}</div>
            <div className="text-sm text-gray-600">{date.date}</div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Escolha o horário</h2>
      <div className="grid grid-cols-3 gap-3">
        {timeSlots.map((slot) => (
          <button
            key={slot.id}
            onClick={() => slot.available && setSelectedTime(slot)}
            disabled={!slot.available}
            className={`p-3 rounded-lg border text-center transition-all ${
              !slot.available
                ? "border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed"
                : selectedTime?.id === slot.id
                ? "border-blue-500 bg-blue-50 text-blue-700"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            {slot.time}
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Confirmar agendamento</h2>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h3 className="font-medium text-blue-900 mb-3">Resumo do agendamento</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-blue-700">Vacina:</span>
            <span className="font-medium text-blue-900">{selectedVaccine?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-700">Local:</span>
            <span className="font-medium text-blue-900">{selectedLocation?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-700">Data:</span>
            <span className="font-medium text-blue-900">
              {selectedDate?.day} - {selectedDate?.date}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-700">Horário:</span>
            <span className="font-medium text-blue-900">{selectedTime?.time}</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <h3 className="font-medium text-gray-900 mb-3">Dados pessoais</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Nome:</span>
            <span className="font-medium text-gray-900">{personalInfo.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">CPF:</span>
            <span className="font-medium text-gray-900">{personalInfo.cpf}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Telefone:</span>
            <span className="font-medium text-gray-900">{personalInfo.phone}</span>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
        <h3 className="font-medium text-yellow-800 mb-2">Importante</h3>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Chegue 15 minutos antes do horário</li>
          <li>• Traga documento com foto e cartão SUS</li>
          <li>• Informe sobre alergias ou medicamentos</li>
        </ul>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        {step > 1 && (
          <button onClick={prevStep} className="p-2 hover:bg-gray-100 rounded-lg">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
        )}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Agendamento</h1>
          <p className="text-gray-600">Agende sua vacina em poucos passos</p>
        </div>
      </div>

      {/* Step Indicator */}

      {/* Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}
        {step === 5 && renderStep5()}
      </div>

      {/* Navigation */}
      {/* <div className="flex gap-3">
        {step < 5 ? (
          <button
            onClick={nextStep}
            disabled={!canProceed()}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              canProceed() ? "bg-blue-600 hover:bg-blue-700 text-white" : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continuar
          </button>
        ) : (
          <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-medium transition-colors">
            Confirmar Agendamento
          </button>
        )}
      </div> */}

      {renderNavigationButtons()}
    </div>
  );
};

export default BookingPage;
