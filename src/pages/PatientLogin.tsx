
// import { useState } from "react";
// import { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { useNavigate } from "react-router-dom";
// import { Mail, Lock, Eye, EyeOff, ArrowLeft, X } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { Storage } from "@capacitor/storage";


// const GoogleIcon = () => (
//   <svg className="h-5 w-5" viewBox="0 0 533.5 544.3">
//     <path fill="#4285F4" d="M533.5 278.4c0-17.3-1.5-34-4.4-50.3H272v95.2h146.9c-6.3 34-25 62.8-53.5 82v68h86.4c50.7-46.8 79.7-115.5 79.7-195.9z"/>
//     <path fill="#34A853" d="M272 544.3c72.9 0 134-24.1 178.6-65.4l-86.4-68c-24 16.1-55 25.6-92.2 25.6-70.9 0-131-47.9-152.4-112.1H32.6v70.5C77.1 479.7 168.4 544.3 272 544.3z"/>
//     <path fill="#FBBC05" d="M119.6 345.1c-5.2-15.5-8.2-32.1-8.2-49s3-33.5 8.2-49V176h-87v68.1c-0.1 34.2 0 68.4 0 102.6h87.1z"/>
//     <path fill="#EA4335" d="M272 107.5c39.6-0.6 77.4 14 106.4 41.2l79.6-79.6C402.1 25.3 343.1 0 272 0 168.4 0 77.1 64.6 32.6 176l87 68.1C141 155.4 201.1 107.5 272 107.5z"/>
//   </svg>
// );

// const FacebookIcon = (props: any) => (
//   <svg {...props} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
//     <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07C2 17.09 5.66 21.19 10.44 21.95v-6.95H7.9v-2.98h2.54V9.8c0-2.5 1.49-3.88 3.78-3.88 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.62.77-1.62 1.56v1.87h2.77l-.44 2.98h-2.33V21.95C18.34 21.19 22 17.09 22 12.07z"/>
//   </svg>
// );

// const PatientLogin = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showForgotPassword, setShowForgotPassword] = useState(false);
//   const [resetEmail, setResetEmail] = useState("");
//   const [rememberMe, setRememberMe] = useState(false);
//   const navigate = useNavigate();
//   const { toast } = useToast();


//   const patientEmails = [
//     "sitakarki@gmail.com",
//     "hari@gmail.com",
//     "ram@gmail.com",
//     "gita@gmail.com"
//   ];


//   const [filteredEmails, setFilteredEmails] = useState<string[]>([])
//   const [showSuggestions, setShowSuggestions] = useState(false);

 
//   // Auto-fill
//   useEffect(() => {
//     const loadLogin = async () => {
//       const { value } = await Storage.get({ key: "patientlogin"})
//       if (value) {
//         const { email, password } = JSON.parse(value);
//         setEmail(email);
//         setPassword(password);
//         setRememberMe(true);
//       }
//     };
//     loadLogin();
//   }, []);

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (email && password) {
//       if (rememberMe) {
//         await Storage.set({ key: "patientlogin",
//            value: JSON.stringify({ email, password }) });
//       } else {
//         await Storage.remove({ key: "patientlogin"}

//          });
//       }
//       await Storage.set({ key: "staffLoggedIn", value: "true" });
//       toast({ title: "Login Successful", description: "Welcome to Staff Portal" });
//       navigate("/staff-Home");
//     } else {
//       toast({ title: "Login Failed", description: "Please enter valid credentials", variant: "destructive" });
//     }
//   };

//   const handleForgotPassword = () => {
//     if (!resetEmail) {
//       toast({ title: "Error", description: "Please enter your email address.", variant: "destructive" });
//       return;
//     }
//     toast({ title: "Success", description: `Password reset link sent to ${resetEmail}` });
//     setShowForgotPassword(false);
//     setResetEmail("");
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-[#f0f7ff] to-[#e0f0ff] flex flex-col relative p-4">

//       {/* Back Button */}
//       <div className="absolute top-6 left-4 mt-8">
//         <button
//           onClick={() => navigate("/")}
//           className="flex items-center gap-2 text-[#003B73] font-semibold text-base"
//         >
//           <ArrowLeft className="h-5 w-5" />
//           Back
//         </button>
//       </div>

//       {/* Header  */}
//       <div className="flex flex-col items-center mt-60 ">
//         <h1 className="text-2xl sm:text-3xl font-bold text-[#003B73] text-center">
//           Staff Login
//         </h1>
//         <p className="text-sm sm:text-base text-[#003B73] text-center mt-1">
//           Enter your credentials to continue
//         </p>
//       </div>

//       {/* Form */}
//       <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col items-center mt-12 space-y-4">

//         {/* Email */}
//         <div className="relative w-full">
//           <div className="flex items-center gap-3 p-3 border border-[#003B73] rounded-lg w-full">
//             <Mail className="h-5 w-5 text-[#003B73]" />
//             <Input
//               type="email"
//               placeholder="Enter your email"
//               autoComplete="username"
//               value={email}
//               onChange={(e) => {
//                 const value = e.target.value;
//                 setEmail(value);
//                 if (value.length > 0) {
//                   const matches = staffEmails.filter(item =>
//                     item.toLowerCase().includes(value.toLowerCase())
//                   );
//                   setFilteredEmails(matches);
//                   setShowSuggestions(matches.length > 0);
//                 } else {
//                   setShowSuggestions(false);
//                 }
//               }}
//               className="flex-1 text-sm border-0 focus:ring-0"
//               required
//             />
//           </div>

//           {showSuggestions && (
//             <div className="absolute w-full border border-gray-300 rounded-lg mt-1 max-h-40 overflow-y-auto z-20 bg-white">
//               {filteredEmails.map((item, index) => (
//                 <div
//                   key={index}
//                   onClick={() => { setEmail(item); setShowSuggestions(false); }}
//                   className="p-2 text-sm cursor-pointer hover:bg-gray-100"
//                 >
//                   {item}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Password */}
//         <div className="flex items-center gap-3 p-3 border border-[#003B73] rounded-lg w-full">
//           <Lock className="h-5 w-5 text-[#003B73]" />
//           <Input
//             type={showPassword ? "text" : "password"}
//             placeholder="Enter your password"
//             autoComplete="current-password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="flex-1 text-sm border-0 focus:ring-0"
//             required
//           />
//           <button type="button" onClick={() => setShowPassword(!showPassword)}>
//             {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//           </button>
//         </div>

//         {/* Remember Me */}
//         <div className="flex items-center gap-2 self-start">
//           <input
//             type="checkbox"
//             checked={rememberMe}
//             onChange={(e) => setRememberMe(e.target.checked)}
//             id="rememberMe"
//             className="w-5 h-5"
//           />
//           <label htmlFor="rememberMe" className="text-sm text-gray-700">Remember Me</label>
//         </div>

//         {/* Forgot Password */}
//         <div className="self-end">
//           <button type="button" onClick={() => setShowForgotPassword(true)} className="text-sm text-[#003B73] hover:underline">
//             Forgot Password?
//           </button>
//         </div>

//         {/* Login Button */}
//         <Button type="submit" className="w-full bg-[#003B73] text-white rounded-2xl py-3 text-lg hover:scale-105 transform transition-all">
//           Log In
//         </Button>
//       </form>

//       {/* Forgot Password Modal */}
//       {showForgotPassword && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="w-full max-w-sm bg-white border border-gray-300 rounded-2xl p-6 space-y-4">
//             <div className="flex items-center justify-between">
//               <h2 className="text-2xl font-bold text-[#003B73]">Reset Password</h2>
//               <button onClick={() => setShowForgotPassword(false)} className="text-gray-500 hover:text-gray-700">
//                 <X className="h-6 w-6" />
//               </button>
//             </div>
//             <p className="text-gray-600 text-sm">Enter your email address and we’ll send you a reset link.</p>
//             <div className="flex items-center gap-3 p-3 border border-[#00AEEF] rounded-lg">
//               <Mail className="h-5 w-5 text-[#00AEEF]" />
//               <Input type="email" placeholder="Enter your email" value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} className="flex-1 text-sm border-0 focus:ring-0" />
//             </div>
//             <div className="flex flex-col sm:flex-row gap-3">
//               <Button className="flex-1 py-3 bg-[#003B73] text-white rounded-lg" onClick={handleForgotPassword}>Send Reset Link</Button>
//               <Button className="flex-1 py-3 border border-gray-300 rounded-lg" onClick={() => setShowForgotPassword(false)}>Cancel</Button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PatientLogin;


