import { useNavigate } from "react-router-dom";
import { User, Stethoscope } from "lucide-react";
import { Storage } from "@capacitor/storage";

const Index = () => {
  const navigate = useNavigate();

  // to save last login details
  const handleNavigate = async (path: string, type: string) => {
    await Storage.set({ key: "lastLoginType", value: type });
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f7ff] to-[#e0f0ff] flex items-center justify-center px-4">
      <div className="w-full max-w-xs flex flex-col items-center">
        {/* HEADER */}
        <div className="text-center mb-8">
          <div className="bg-[#003B73] w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-md">
            <Stethoscope className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#003B73] mt-4">Nepal Health</h1>
          <p className="text-xl text-[#003B73]">Insurance Portal</p>
        </div>

        {/* BUTTONS */}
        <div className="w-full space-y-4">

        {/* Staff Login */}
          <button
            onClick={() => handleNavigate("/staff-login", "staff")}
            className="w-full bg-[#003B73] text-white border-2 border-white rounded-[1rem] shadow-lg py-3 px-4 hover:scale-105 transform transition-all flex items-center gap-4"
          >
            <div className="bg-white p-2 rounded-xl flex items-center justify-center">
              <Stethoscope className="h-10 w-10 text-[#003B73]" />
            </div>
            <span className="text-xl font-semibold">Staff</span>
          </button>
          
          {/* Patient Login */}
          <button
            onClick={() => handleNavigate("/patient-login", "patient")}
            className="w-full bg-white/80 rounded-2xl shadow-md py-3 px-4 border-2 border-[#003B73] hover:scale-105 transform transition-all flex items-center gap-4"
          >
            <div className="bg-[#003B73] p-2 rounded-xl flex items-center justify-center">
              <User className="h-10 w-10 text-white" />
            </div>
            <span className="text-xl font-semibold text-[#003B73]">Patient</span>
          </button>

        </div>
      </div>
    </div>
  );
};

export default Index;
