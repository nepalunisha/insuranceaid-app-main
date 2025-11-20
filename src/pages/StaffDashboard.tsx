import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Storage } from "@capacitor/storage";

const mockPatients = [
  { id: "P1001", name: "Unisha Nepal" },
  { id: "P1002", name: "Ram Bahadur" },
  { id: "P1003", name: "Sita Tamang" },
  { id: "P1004", name: "David Magar" },
  { id: "P1005", name: "Sarina Shrestha" },
  { id: "P1006", name: "Dikshya Shrestha" },
  { id: "P1007", name: "Sanjana Bhandari" },
];

const StaffDashboard = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<typeof mockPatients>([]);
  const [selectedPatient, setSelectedPatient] = useState<typeof mockPatients[0] | null>(null);
  const [startDate, setStartDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [endDate, setEndDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLogin = async () => {
      const { value } = await Storage.get({ key: "staffLoggedIn" });
      if (value !== "true") {
        toast({
          title: "Access Denied",
          description: "Please log in to continue",
          variant: "destructive",
        });
        navigate("/staff-login", { replace: true });
      } else {
        setLoading(false);
      }
    };
    checkLogin();
  }, [navigate, toast]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (!value) return setSuggestions([]);
    setSuggestions(
      mockPatients.filter(
        (p) => p.name.toLowerCase().includes(value.toLowerCase()) || p.id.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  const selectPatient = (p: typeof mockPatients[0]) => {
    setSelectedPatient(p);
    setSearchQuery("");
    setSuggestions([]);
    toast({ title: "Patient Selected", description: p.name });
  };

  const proceedToPrepareClaim = () => {
    if (selectedPatient) navigate("/staff-prepare-claim", { state: { patient: selectedPatient } });
    else toast({ title: "Error", description: "Please select a patient first.", variant: "destructive" });
  };

  if (loading) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0f7ff] to-[#e0f0ff] flex flex-col items-center relative p-4">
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

      {/* Header */}
      <div className="mt-60 flex flex-col items-center gap-1">
        <h2 className="text-2xl font-bold text-[#003B73] text-center">Prepare Insurance Claim</h2>
        <p className="text-sm text-gray-700 text-center">Select patient and billing dates</p>
      </div>

      {/* Main Form */}
      <div className="w-full max-w-sm flex flex-col items-center mt-12 space-y-4">

        {/* Patient Search */}
        {!selectedPatient ? (
          <div className="relative w-full">
            <Input
              placeholder="Enter Patient ID or Name"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full p-4 border border-[#003B73] rounded-xl shadow-sm focus:ring-2 focus:ring-[#003B73]"
            />
            {suggestions.length > 0 && (
              <div className="absolute w-full bg-white border border-gray-300 rounded-xl mt-1 max-h-48 overflow-y-auto z-20 shadow-md">
                {suggestions.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => selectPatient(p)}
                    className="p-3 text-sm cursor-pointer hover:bg-[#e0f0ff] rounded-lg"
                  >
                    {p.name} ({p.id})
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="w-full p-4 border border-[#003B73] rounded-xl space-y-2 shadow-sm bg-white">
            <p className="text-sm"><strong>Patient ID:</strong> {selectedPatient.id}</p>
            <p className="text-sm"><strong>Patient Name:</strong> {selectedPatient.name}</p>
            <Button variant="outline" className="w-full py-3 border-[#003B73]" onClick={() => setSelectedPatient(null)}>
              Change Patient
            </Button>
          </div>
        )}

        {/* Dates */}
        <div className="w-full flex flex-col space-y-3">
          <Input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full p-4 border border-[#003B73] rounded-xl shadow-sm focus:ring-2 focus:ring-[#003B73]"
          />
          <Input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full p-4 border border-[#003B73] rounded-xl shadow-sm focus:ring-2 focus:ring-[#003B73]"
          />
        </div>

        {/* Proceed Button */}
        <Button className="w-full bg-[#003B73] py-4 text-white text-lg font-semibold rounded-2xl shadow-md hover:scale-105 transform transition-all" onClick={proceedToPrepareClaim}>
          Proceed to Prepare New Claim
        </Button>
      </div>
    </div>
  );
};

export default StaffDashboard;
