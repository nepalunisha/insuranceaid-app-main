import { useState } from "react";
import { Upload, FileText, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Storage } from "@capacitor/storage";

const UploadDocuments = () => {
  const [claimNumber, setClaimNumber] = useState("");
  const [fileName, setFileName] = useState("");
  const navigate = useNavigate();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const handleUpload = async () => {
    if (!claimNumber.trim()) {
      alert("Please enter Claim Number");
      return;
    }
    if (!fileName) {
      alert("Please choose a file first");
      return;
    }

    // Retrieve existing files
    const { value } = await Storage.get({ key: "uploadedFiles" });
    const files = value ? JSON.parse(value) : [];

    // Add new file with claim number
    files.push({ claimNumber, fileName, uploadedAt: new Date().toISOString() });

    // Save back
    await Storage.set({ key: "uploadedFiles", value: JSON.stringify(files) });

    alert(`File ${fileName} uploaded successfully for Claim #${claimNumber}!`);
    setClaimNumber("");
    setFileName("");
    navigate("/");
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center p-4 bg-[#f8fafc]">
      {/* Back Button */}
      <div className="absolute top-6 left-4 mt-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-[#003B73] font-semibold text-base"
        >
          <ArrowLeft className="h-5 w-5" />
          Home
        </button>
      </div>

      <div className="w-full max-w-md p-6 rounded-2xl mt-20">
        <h1 className="text-xl font-bold text-[#003B73] mb-5">Upload Document</h1>

        {/* Claim Number Input */}
        <div className="mb-4">
          <label className="text-sm text-gray-700 font-medium">Claim Number</label>
          <input
            type="text"
            placeholder="Enter Claim Number"
            value={claimNumber}
            onChange={(e) => setClaimNumber(e.target.value)}
            className="w-full border rounded-lg p-2 mt-1 text-sm"
          />
        </div>

        {/* Upload Box */}
        <div className="mb-4">
          <label className="text-sm font-medium">
            <FileText className="inline h-4 w-4 mr-1" />
            Doctor's Prescription
          </label>

          <div className="border-2 border-dashed p-5 mt-2 rounded-xl text-center">
            <Upload className="h-8 w-8 text-[#00AEEF] mx-auto" />
            <label className="cursor-pointer mt-2 inline-block">
              <input type="file" className="hidden" onChange={handleFileChange} />
              <span className="underline text-[#003B73]">Choose File</span>
            </label>
            <p className="text-xs mt-1">{fileName || "No file chosen"}</p>
          </div>
        </div>

        <button
          onClick={handleUpload}
          className="bg-[#003B73] text-white p-3 rounded-xl w-full mt-3 text-lg"
        >
          Submit Document
        </button>
      </div>
    </div>
  );
};

export default UploadDocuments;
