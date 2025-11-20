import { useNavigate } from "react-router-dom";
import { Upload, FileText, Send, ArrowLeft } from "lucide-react";

const StaffHome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0f7ff] to-[#e0f0ff] flex flex-col relative p-4">

      {/* Back Button */}
      <div className="absolute top-6 left-4 mt-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-[#003B73] font-semibold text-base"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </button>
      </div>

      {/* Header  */}
      <div className="flex flex-col items-center mt-60 ">

        <h1 className="text-2xl sm:text-3xl font-bold text-[#003B73] text-center">
          Insurance Dashboard
        </h1>
        <p className="text-sm sm:text-base text-[#003B73] text-center mt-2">
          Choose an option to proceed
        </p>
      </div>

      {/* Buttons  */}
      <div className="flex flex-col w-full items-center justify-center mt-12 space-y-4">

        {/* Prepare Claim */}
        <button
          onClick={() => navigate("/staff-dashboard")}
          className="w-full max-w-md text-[#003B73] bg-white border-2 border-[#003B73] rounded-2xl py-4 px-5 flex items-center gap-4 shadow-lg transition-transform hover:scale-105"
        >
          <div className="bg-[#003B73] p-3 rounded-xl flex-shrink-0">
            <Send className="h-8 w-8 text-white" />
          </div>
          <div className="text-left">
            <h2 className="text-lg sm:text-xl font-bold">Prepare Claim</h2>
            <p className="text-sm sm:text-base">Start preparing a claim</p>
          </div>
        </button>

        {/* Claim History */}
        <button
          onClick={() => navigate("/View-Claims")}
          className="w-full max-w-md bg-white text-[#003B73] border-2 border-[#003B73] rounded-2xl py-4 px-5 flex items-center gap-4 shadow-md transition-transform hover:scale-105"
        >
          <div className="bg-[#003B73] p-3 rounded-xl flex-shrink-0">
            <FileText className="h-8 w-8 text-white" />
          </div>
          <div className="text-left">
            <h2 className="text-lg sm:text-xl font-bold">Claim History</h2>
            <p className="text-sm sm:text-base">View all submitted claims</p>
          </div>
        </button>

        {/* Upload Documents */}
        <button
          onClick={() => navigate("/upload-documents")}
          className="w-full max-w-md bg-white text-[#003B73] border-2 border-[#003B73] rounded-2xl py-4 px-5 flex items-center gap-4 shadow-md transition-transform hover:scale-105"
        >
          <div className="bg-[#003B73] p-3 rounded-xl flex-shrink-0">
            <Upload className="h-8 w-8 text-white" />
          </div>
          <div className="text-left">
            <h2 className="text-lg sm:text-xl font-bold">Upload Documents</h2>
            <p className="text-sm sm:text-base">Upload patient or claim files</p>
          </div>
        </button>
      </div>
    </div>
  
  );
};

export default StaffHome;
