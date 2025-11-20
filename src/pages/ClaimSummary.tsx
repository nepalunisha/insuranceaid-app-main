// import { useState } from "react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { useToast } from "@/hooks/use-toast";
// import { useNavigate, useLocation } from "react-router-dom";
// import { CheckCircle, ArrowLeft, FileText } from "lucide-react";

// const ClaimSummary = () => {
//   const { toast } = useToast();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // Get claim data from navigation state or use defaults
//   const claimData = location.state || {
//     patientId: "P001",
//     patientName: "John Doe",
//     claimCode: "CLM-2025-001",
//     opdTotal: 100,
//     pharmacyTotal: 50,
//     labTotal: 30,
//     comments: "Regular checkup",
//   };

//   const totalAmount = claimData.opdTotal + claimData.pharmacyTotal + claimData.labTotal;

//   const handlePrepareClaim = async () => {
//     if (totalAmount <= 0) {
//       toast({
//         title: "Error",
//         description: "No claim items to prepare!",
//         variant: "destructive",
//       });
//       return;
//     }

//     setIsSubmitting(true);
//     try {
//       await new Promise(resolve => setTimeout(resolve, 1000));
      
//       toast({
//         title: "Success",
//         description: `Claim prepared successfully! Total: $${totalAmount}`,
//         variant: "default",
//       });

//       // Navigate to dashboard after success
//       setTimeout(() => {
//         navigate("/patient-dashboard");
//       }, 1500);
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to prepare claim. Please try again.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleEdit = () => {
//     navigate("/patient-search", { state: claimData });
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#e8f0f7] flex items-center justify-center p-4">
//       <Card className="w-full max-w-2xl border-0 shadow-2xl rounded-3xl overflow-hidden">
//         <CardContent className="p-8 space-y-8">
//           {/* Header */}
//           <div className="text-center space-y-2">
//             <h1 className="text-3xl md:text-4xl font-extrabold text-[#003B73]">
//               Claim Summary
//             </h1>
//             <p className="text-gray-600 text-sm md:text-base">Review your claim details before submitting</p>
//           </div>

//           {/* Patient Info */}
//           <div className="bg-blue-50 p-6 rounded-2xl border border-blue-200">
//             <h2 className="text-lg font-semibold text-[#003B73] mb-4">Patient Information</h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
//               <div>
//                 <p className="text-gray-600 text-xs font-semibold uppercase">Patient ID</p>
//                 <p className="text-lg font-bold text-[#003B73]">{claimData.patientId}</p>
//               </div>
//               <div>
//                 <p className="text-gray-600 text-xs font-semibold uppercase">Patient Name</p>
//                 <p className="text-lg font-bold text-[#003B73]">{claimData.patientName}</p>
//               </div>
//               <div>
//                 <p className="text-gray-600 text-xs font-semibold uppercase">Claim Code</p>
//                 <p className="text-lg font-bold text-[#003B73]">{claimData.claimCode}</p>
//               </div>
//               <div>
//                 <p className="text-gray-600 text-xs font-semibold uppercase">Date</p>
//                 <p className="text-lg font-bold text-[#003B73]">{new Date().toLocaleDateString()}</p>
//               </div>
//             </div>
//           </div>

//           {/* Claim Breakdown */}
//           <div className="space-y-3">
//             <h2 className="text-lg font-semibold text-[#003B73] mb-4">Claim Breakdown</h2>
//             <div className="space-y-3 bg-gray-50 p-6 rounded-2xl">
//               <div className="flex justify-between items-center py-3 border-b border-gray-200">
//                 <span className="text-gray-700 font-medium">OPD Total:</span>
//                 <span className="text-lg font-bold text-[#00AEEF]">${claimData.opdTotal.toFixed(2)}</span>
//               </div>
//               <div className="flex justify-between items-center py-3 border-b border-gray-200">
//                 <span className="text-gray-700 font-medium">Pharmacy Total:</span>
//                 <span className="text-lg font-bold text-[#00AEEF]">${claimData.pharmacyTotal.toFixed(2)}</span>
//               </div>
//               <div className="flex justify-between items-center py-3 border-b border-gray-200">
//                 <span className="text-gray-700 font-medium">Lab Total:</span>
//                 <span className="text-lg font-bold text-[#00AEEF]">${claimData.labTotal.toFixed(2)}</span>
//               </div>
//               <div className="flex justify-between items-center py-4 bg-gradient-to-r from-[#003B73] to-[#00AEEF] text-white px-4 rounded-xl mt-4">
//                 <span className="text-lg font-extrabold">Total Amount:</span>
//                 <span className="text-2xl font-extrabold">${totalAmount.toFixed(2)}</span>
//               </div>
//             </div>
//           </div>

//           {/* Comments Section */}
//           {claimData.comments && (
//             <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-200">
//               <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Comments</p>
//               <p className="text-sm text-gray-800">{claimData.comments}</p>
//             </div>
//           )}

//           {/* Action Buttons */}
//           <div className="flex flex-col md:flex-row gap-4 pt-4">
//             <Button
//               variant="outline"
//               className="flex-1 h-14 text-base font-semibold border-2 border-gray-300 text-[#003B73] hover:bg-gray-100 rounded-xl"
//               onClick={handleEdit}
//               disabled={isSubmitting}
//             >
//               <ArrowLeft className="mr-2 h-5 w-5" />
//               Edit Claim
//             </Button>
//             <Button
//               className="flex-1 h-14 bg-gradient-to-r from-[#003B73] to-[#00AEEF] hover:from-[#002B55] hover:to-[#0090D9] text-white font-extrabold text-base rounded-xl shadow-lg"
//               onClick={handlePrepareClaim}
//               disabled={isSubmitting}
//             >
//               <CheckCircle className="mr-2 h-5 w-5" />
//               {isSubmitting ? "Submitting..." : "Submit Claim"}
//             </Button>
//           </div>

//           {/* Back Button */}
//           <button
//             onClick={() => navigate("/patient-dashboard")}
//             className="w-full text-center text-sm text-gray-600 hover:text-[#003B73] font-semibold transition-colors mt-4"
//           >
//             Back to Dashboard
//           </button>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default ClaimSummary;
