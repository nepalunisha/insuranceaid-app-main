import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Storage } from "@capacitor/storage";

const ViewClaims = () => {
  const navigate = useNavigate();
  const [claims, setClaims] = useState<any[]>([]);

  useEffect(() => {
    const fetchClaims = async () => {
      const { value } = await Storage.get({ key: "claims" });
      if (value) {
        setClaims(JSON.parse(value));
      }
    };
    fetchClaims();
  }, []);

  const handleFileUpload = async (index: number, file: File) => {
    const updatedClaims = [...claims];
    updatedClaims[index].prescriptionFileName = file.name;
    setClaims(updatedClaims);

    await Storage.set({
      key: "claims",
      value: JSON.stringify(updatedClaims),
    });
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col pb-10 px-4">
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

      <h1 className="text-2xl sm:text-3xl font-bold text-[#003B73] text-center mt-20">
        View Submitted Claims
      </h1>

      <div className="flex flex-col items-center mt-10 w-full overflow-x-auto">
        <table className="w-full border text-center text-xs">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-2 py-1">Patient Name</th>
              <th className="border px-2 py-1">Claim Code</th>
              <th className="border px-2 py-1">Claim Amount</th>
              <th className="border px-2 py-1">Created At</th>
              <th className="border px-2 py-1">Response Status</th>
              <th className="border px-2 py-1">Outcome</th>
              <th className="border px-2 py-1">Upload Document</th>
            </tr>
          </thead>
          <tbody>
            {claims.map((c, index) => (
              <tr key={index}>
                <td className="border px-1 py-1">{c.patient?.name}</td>
                <td className="border px-1 py-1">{c.claimCode}</td>
                <td className="border px-1 py-1">
                  {c.billData?.visits?.reduce((a: number, v: any) => a + (v.amount || 0), 0).toFixed(2)}
                </td>
                <td className="border px-1 py-1">{c.createdAt}</td>
                <td className="border px-1 py-1">{c.responseStatus}</td>
                <td className="border px-1 py-1">{c.outcome}</td>
                <td className="border px-1 py-1">
                  {/* Upload Document functionality */}
                  <label className="cursor-pointer inline-block bg-blue-600 text-white px-2 py-1 rounded text-xs">
                    {c.prescriptionFileName || "Upload"}
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        handleFileUpload(index, file);
                      }}
                    />
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewClaims;
