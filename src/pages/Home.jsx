









// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   motion,
//   useMotionValue,
//   useTransform,
//   animate,
//   useInView,
// } from "framer-motion";
// import toast from "react-hot-toast";

// const colors = {
//   navy: "#0F2133",
//   dark: "#071827",
//   teal: "#009494",
//   gold: "#DFA119",
//   white: "#FFFFFF",
// };

// const homeServices = [
//   {
//     id: 1,
//     title: "Ants Eradication",
//     image: "/images/ants.webp",
//     details:
//       "Targeted pest control treatment to clear out active ant colonies and block entry points to stop them from coming back.",
//   },
//   {
//     id: 2,
//     title: "Bed Bugs Treatment",
//     image: "/images/bedbugs.webp",
//     details:
//       "Complete deep-clean treatments for mattresses, fabrics, and furniture frames using highly safe and practical local methods.",
//   },
//   {
//     id: 3,
//     title: "Carpet Moth Removal",
//     image: "/images/moth.webp",
//     details:
//       "Specialist removal solutions to fully protect your premium carpets, clothing, and interior rugs from severe fiber damage.",
//   },
// ];

// const stats = [
//   { number: 520, suffix: "+", label: "Properties Cleared" },
//   { number: 310, suffix: "+", label: "Regular Contracts" },
//   { number: 650, suffix: "+", label: "Verified Reviews" },
//   { number: 12, suffix: "+", label: "Years in Industry" },
// ];

// const fadeUp = {
//   hidden: { opacity: 0, y: 35 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
// };

// const fadeLeft = {
//   hidden: { opacity: 0, x: -35 },
//   show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } },
// };

// const fadeRight = {
//   hidden: { opacity: 0, x: 35 },
//   show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } },
// };

// const zoomIn = {
//   hidden: { opacity: 0, scale: 0.94 },
//   show: { opacity: 1, scale: 1, transition: { duration: 0.65, ease: "easeOut" } },
// };

// const stagger = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.12 } },
// };

// const Counter = ({ value, suffix }) => {
//   const ref = useRef(null);
//   const motionValue = useMotionValue(0);
//   const rounded = useTransform(motionValue, (latest) => Math.round(latest));
//   const isInView = useInView(ref, { once: true, margin: "-100px" });

//   useEffect(() => {
//     if (isInView) {
//       const controls = animate(motionValue, value, {
//         duration: 2,
//         ease: "easeOut",
//       });
//       return controls.stop;
//     }
//   }, [isInView, motionValue, value]);

//   return (
//     <span ref={ref} className="font-black text-lg sm:text-5xl tracking-tight text-white">
//       <motion.span>{rounded}</motion.span>
//       {suffix}
//     </span>
//   );
// };

// const Home = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     postcode: "",
//     phone: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [phoneError, setPhoneError] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     if (e.target.name === "phone") setPhoneError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.phone.trim()) {
//       setPhoneError("Phone number is missing");
//       return;
//     }

//     setLoading(true);

//     toast.promise(
//       axios.post("http://localhost:5000/api/callback", formData),
//       {
//         loading: "Processing callback sync...",
//         success: () => {
//           setFormData({ name: "", postcode: "", phone: "" });
//           setLoading(false);
//           return "Request logged successfully! 📞";
//         },
//         error: (error) => {
//           setLoading(false);
//           return error.response?.data?.message || "Connection error. Retry.";
//         },
//       },
//       {
//         style: { fontFamily: "sans-serif", fontSize: "13px" },
//         success: { style: { background: colors.navy, color: colors.white } },
//         error: { style: { background: colors.gold, color: colors.white } },
//       }
//     );
//   };

//   return (
//     <main className="bg-[#071827] text-white min-h-screen font-sans antialiased overflow-hidden">
//       {/* HERO */}
//       <motion.section
//         initial="hidden"
//         animate="show"
//         variants={stagger}
//         className="relative bg-[#0F2133] pt-14 sm:pt-24 pb-10 sm:pb-16 overflow-hidden border-b border-[#009494]/30"
//       >
//         <motion.div
//           animate={{ rotate: 360 }}
//           transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
//           className="absolute -top-24 -right-24 sm:-top-32 sm:-right-32 w-52 h-52 sm:w-80 sm:h-80 rounded-full border-[22px] sm:border-[35px] border-[#DFA119]/20"
//         />

//         <motion.div
//           animate={{ y: [0, -20, 0] }}
//           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -bottom-20 -left-20 sm:-bottom-24 sm:-left-24 w-52 h-52 sm:w-72 sm:h-72 rounded-full bg-[#009494]/20 blur-3xl"
//         />

//         <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
//           <div className="absolute inset-0 bg-[radial-gradient(#009494_1px,transparent_1px)] [background-size:24px_24px]" />
//         </div>

//         <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 relative z-10">
//           <div className="grid grid-cols-12 gap-3 sm:gap-8 items-center mb-8 sm:mb-16">
//             <motion.div
//               variants={fadeLeft}
//               className="col-span-3 flex flex-col gap-2 sm:gap-3 border-l-2 border-[#009494]/30 pl-2 sm:pl-4"
//             >
//               <motion.div
//                 whileHover={{ x: 8, scale: 1.03 }}
//                 className="bg-[#071827]/70 border border-[#009494]/25 p-2 sm:p-3 rounded-xl backdrop-blur-sm"
//               >
//                 <span className="text-[#009494] text-[8px] sm:text-xs font-black block">
//                   AREA COVERAGE
//                 </span>
//                 <p className="text-gray-300 text-[7px] sm:text-xs mt-1 leading-tight">
//                   Morden, Greater London & Surrounding Sectors.
//                 </p>
//               </motion.div>

//               <motion.div
//                 whileHover={{ x: 8, scale: 1.03 }}
//                 className="bg-[#071827]/70 border border-[#DFA119]/25 p-2 sm:p-3 rounded-xl backdrop-blur-sm"
//               >
//                 <span className="text-[#DFA119] text-[8px] sm:text-xs font-black block">
//                   RESPONSE METRIC
//                 </span>
//                 <p className="text-gray-300 text-[7px] sm:text-xs mt-1 leading-tight">
//                   Direct dispatch within 60 minutes.
//                 </p>
//               </motion.div>
//             </motion.div>

//             <motion.div variants={fadeUp} className="col-span-9 space-y-3 sm:space-y-5 text-left">
//               <motion.div
//                 variants={zoomIn}
//                 className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#071827]/70 border border-[#009494]/30 px-2 sm:px-3 py-1 rounded-full text-white text-[8px] sm:text-xs font-medium"
//               >
//                 <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#009494] animate-pulse" />
//                 Morden Pest Treatment Center
//               </motion.div>

//               <motion.h1
//                 variants={fadeUp}
//                 className="text-xl sm:text-6xl font-black text-white tracking-tight leading-none max-w-4xl"
//               >
//                 Pest Treatment in Direct Residential &{" "}
//                 <span className="text-[#009494]">Commercial Property </span>{" "}
                
//               </motion.h1>

//               <motion.p
//                 variants={fadeUp}
//                 className="text-gray-300 text-[10px] sm:text-base max-w-2xl leading-relaxed"
//               >
//                 SafeSphere Services eliminates active infestations across residential setups and business infrastructure.
//               </motion.p>
//             </motion.div>
//           </div>

//           <motion.div
//             variants={zoomIn}
//             whileHover={{ y: -5 }}
//             className="bg-[#071827] rounded-2xl border border-[#009494]/30 shadow-2xl shadow-black/30 p-3 sm:p-8"
//           >
//             <div className="mb-3 sm:mb-4">
//               <h2 className="text-xs sm:text-lg font-black text-white uppercase tracking-wider">
//                 Instant Callback Request
//               </h2>
//               <p className="text-[8px] sm:text-xs text-gray-300">
//                 Provide local details to verify operational schedule slots.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="grid grid-cols-4 gap-2 sm:gap-4 items-end">
//               <div className="space-y-1">
//                 <label className="text-[7px] sm:text-[11px] uppercase tracking-wider font-extrabold text-[#DFA119]">
//                   Your Name
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="John"
//                   required
//                   className="w-full bg-[#0F2133] border border-[#009494]/30 rounded-lg px-2 sm:px-3 py-2 text-[8px] sm:text-xs outline-none focus:border-[#DFA119] text-white placeholder:text-gray-400 font-medium"
//                 />
//               </div>

//               <div className="space-y-1">
//                 <label className="text-[7px] sm:text-[11px] uppercase tracking-wider font-extrabold text-[#DFA119]">
//                   Postcode
//                 </label>
//                 <input
//                   type="text"
//                   name="postcode"
//                   value={formData.postcode}
//                   onChange={handleChange}
//                   placeholder="SM4"
//                   required
//                   className="w-full bg-[#0F2133] border border-[#009494]/30 rounded-lg px-2 sm:px-3 py-2 text-[8px] sm:text-xs outline-none focus:border-[#DFA119] text-white placeholder:text-gray-400 font-medium"
//                 />
//               </div>

//               <div className="space-y-1">
//                 <label className="text-[7px] sm:text-[11px] uppercase tracking-wider font-extrabold text-[#DFA119]">
//                   Phone
//                 </label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="Number"
//                   required
//                   className={`w-full bg-[#0F2133] border rounded-lg px-2 sm:px-3 py-2 text-[8px] sm:text-xs outline-none text-white placeholder:text-gray-400 font-medium ${
//                     phoneError ? "border-red-500" : "border-[#009494]/30 focus:border-[#DFA119]"
//                   }`}
//                 />
//               </div>

//               <motion.button
//                 whileHover={{ scale: 1.04 }}
//                 whileTap={{ scale: 0.96 }}
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-[#009494] hover:bg-[#DFA119] text-white py-2 rounded-lg font-bold tracking-widest text-[7px] sm:text-[11px] uppercase transition-all disabled:opacity-50 cursor-pointer shadow-md shadow-[#009494]/20"
//               >
//                 {loading ? "Syncing..." : "Get Callback"}
//               </motion.button>
//             </form>

//             {phoneError && <p className="text-red-400 text-xs font-bold mt-2">⚠️ {phoneError}</p>}
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* ABOUT */}


//       <motion.section
//   initial="hidden"
//   whileInView="show"
//   viewport={{ once: true, amount: 0.25 }}
//   variants={stagger}
//   className="py-12 sm:py-24 bg-[#071827] relative border-b border-[#009494]/20"
// >
//   <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#009494_1px,transparent_1px)] [background-size:26px_26px]" />

//   <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 relative z-10">
//     <div className="relative flex flex-col gap-6 sm:gap-10 items-center">

//       {/* IMAGE */}
//       <motion.div
//         variants={fadeUp}
//         whileHover={{ scale: 1.02 }}
//         className="relative h-[260px] sm:h-[500px] w-full max-w-5xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl shadow-black/30 group border border-[#009494]/30"
//       >
//         <img
//           src="/images/about/about1.webp"
//           alt="SafeSphere functional pest control site assessment"
//           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//         />

//         <div className="absolute inset-0 bg-gradient-to-t from-[#071827]/90 via-[#0F2133]/30 to-transparent" />

//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4 }}
//           viewport={{ once: true }}
//           className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 bg-[#071827]/95 backdrop-blur p-2 sm:p-4 rounded-xl border border-[#009494]/30 max-w-[140px] sm:max-w-xs"
//         >
//           <span className="text-[6px] sm:text-[10px] font-black tracking-widest uppercase text-[#DFA119] block">
//             OPERATIONAL MOTTO
//           </span>

//           <p className="text-[7px] sm:text-xs text-white font-bold mt-1 leading-tight">
//             Direct treatment strategies, clean records.
//           </p>
//         </motion.div>
//       </motion.div>

//       {/* CONTENT */}
//       <motion.div
//         variants={fadeUp}
//         className="w-full max-w-5xl bg-[#0F2133] p-4 sm:p-10 rounded-2xl shadow-xl shadow-black/30 border border-[#009494]/30 space-y-4 sm:space-y-6 relative z-10"
//       >
//         <div>
//           <span className="text-[#DFA119] text-[7px] sm:text-xs font-extrabold tracking-widest uppercase block mb-1">
//             PROVEN BACKGROUND
//           </span>

//           <h2 className="text-lg sm:text-3xl font-black text-white tracking-tight leading-tight">
//             Protecting Residential and Commercial Spaces From Pests.
//           </h2>
//         </div>

//         <p className="text-gray-300 text-[10px] sm:text-sm leading-relaxed">
//           SafeSphere Services delivers comprehensive pest control treatments
//           without technical friction or hidden strings.
//         </p>

//         <div className="border-t border-[#009494]/30 pt-3 sm:pt-4 space-y-2 sm:space-y-3">
//           {[
//             {
//               title: "Comprehensive Space Cleanouts",
//               text: "Safe treatment frameworks tailored for safety standards.",
//               color: "#009494",
//             },
//             {
//               title: "Certified Local Technicians",
//               text: "Experienced management deployed direct within local areas.",
//               color: "#DFA119",
//             },
//           ].map((item, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ x: 8 }}
//               className="flex gap-2 sm:gap-3 items-start"
//             >
//               <div
//                 className="w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[8px] sm:text-xs font-bold shrink-0"
//                 style={{
//                   backgroundColor: `${item.color}20`,
//                   color: item.color,
//                 }}
//               >
//                 ✓
//               </div>

//               <div>
//                 <h4 className="text-[9px] sm:text-xs font-black text-white">
//                   {item.title}
//                 </h4>

//                 <p className="text-gray-300 text-[8px] sm:text-[11px] leading-tight">
//                   {item.text}
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         <motion.button
//           whileHover={{ scale: 1.04 }}
//           whileTap={{ scale: 0.96 }}
//           onClick={() => navigate("/about-us")}
//           className="inline-flex items-center gap-1 sm:gap-2 border-2 border-[#009494] text-white hover:bg-[#009494] px-3 sm:px-5 py-1.5 sm:py-2 rounded-lg font-black text-[8px] sm:text-xs uppercase tracking-wider transition-all cursor-pointer"
//         >
//           Learn History <span>→</span>
//         </motion.button>
//       </motion.div>

//     </div>
//   </div>
// </motion.section>

//       {/* SERVICES */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.2 }}
//         variants={stagger}
//         className="py-12 sm:py-24 bg-[#0F2133] border-t border-b border-[#009494]/20 relative"
//       >
//         <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(135deg,#009494_1px,transparent_1px)] [background-size:28px_28px]" />

//         <div className="max-w-5xl mx-auto px-2 sm:px-4 relative z-10">
//           <motion.div variants={fadeUp} className="text-center max-w-xl mx-auto mb-8 sm:mb-16">
//             <span className="text-[#DFA119] text-[8px] sm:text-xs font-black uppercase tracking-[0.25em]">
//               SafeSphere Services
//             </span>
//             <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight mt-2">
//               Available Services
//             </h2>
//             <p className="text-[9px] sm:text-xs text-gray-300 mt-2">
//               Select a targeted service track to fix your structural issue permanently.
//             </p>
//           </motion.div>

//           <div className="space-y-4 sm:space-y-8">
//             {homeServices.map((service, idx) => (
//               <motion.div
//                 variants={fadeUp}
//                 whileHover={{ y: -8, scale: 1.01 }}
//                 whileTap={{ scale: 0.98 }}
//                 key={service.id}
//                 onClick={() => navigate("/contact-us")}
//                 className="bg-[#071827] rounded-2xl border border-[#009494]/30 p-3 sm:p-6 shadow-xl shadow-black/25 hover:shadow-[#009494]/20 transition-all duration-300 cursor-pointer group grid grid-cols-12 gap-3 sm:gap-6 items-center"
//               >
//                 <div
//                   className={`col-span-4 h-28 sm:h-40 w-full rounded-xl overflow-hidden relative border border-[#009494]/20 ${
//                     idx % 2 === 1 ? "order-last" : ""
//                   }`}
//                 >
//                   <img
//                     src={service.image}
//                     alt={service.title}
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#071827]/40 to-transparent" />
//                 </div>

//                 <div className="col-span-8 space-y-1 sm:space-y-2 text-left">
//                   <h3 className="text-sm sm:text-xl font-black text-white group-hover:text-[#DFA119] transition-colors">
//                     {service.title}
//                   </h3>
//                   <p className="text-gray-300 text-[8px] sm:text-sm leading-relaxed">
//                     {service.details}
//                   </p>
//                   <div className="pt-1 sm:pt-2 flex items-center gap-1.5 text-[7px] sm:text-xs font-black text-[#009494] group-hover:text-[#DFA119] uppercase tracking-wider transition-colors">
//                     Book Your Inspection{" "}
//                     <span className="group-hover:translate-x-1 transition-transform">➔</span>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>

//           <motion.div variants={fadeUp} className="text-center mt-6 sm:mt-10">
//             <motion.button
//               whileHover={{ scale: 1.04 }}
//               whileTap={{ scale: 0.96 }}
//               onClick={() => navigate("/services")}
//               className="bg-[#009494] hover:bg-[#DFA119] text-white font-extrabold text-[8px] sm:text-xs uppercase tracking-widest px-5 sm:px-8 py-3 sm:py-3.5 rounded-xl shadow-md transition-all"
//             >
//               View Our Services
//             </motion.button>
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* COUNTERS */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.25 }}
//         variants={stagger}
//         className="py-10 sm:py-16 bg-[#071827] border-b border-[#009494]/20"
//       >
//         <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
//           <div className="grid grid-cols-4 gap-3 sm:gap-8">
//             {stats.map((item, index) => (
//               <motion.div
//                 variants={fadeUp}
//                 whileHover={{ y: -6 }}
//                 key={index}
//                 className="border-l-4 border-[#009494] pl-2 sm:pl-4 py-1"
//               >
//                 <Counter value={item.number} suffix={item.suffix} />
//                 <p className="text-[#DFA119] font-extrabold text-[7px] sm:text-[11px] uppercase tracking-wider mt-1 leading-tight">
//                   {item.label}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* CTA */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.25 }}
//         variants={zoomIn}
//         className="py-12 sm:py-20 bg-[#0F2133] relative overflow-hidden"
//       >
//         <motion.div
//           animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
//           transition={{ duration: 6, repeat: Infinity }}
//           className="absolute top-10 right-10 w-32 h-32 sm:w-44 sm:h-44 bg-[#DFA119]/20 rounded-full blur-3xl"
//         />

//         <motion.div
//           animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
//           transition={{ duration: 7, repeat: Infinity }}
//           className="absolute bottom-10 left-10 w-32 h-32 sm:w-44 sm:h-44 bg-[#009494]/20 rounded-full blur-3xl"
//         />

//         <div className="max-w-6xl mx-auto px-2 sm:px-4 lg:px-8 relative z-10">
//           <motion.div
//             whileHover={{ y: -5 }}
//             className="bg-[#071827] border border-[#009494]/30 rounded-3xl p-4 sm:p-12 grid grid-cols-12 gap-3 sm:gap-8 items-center shadow-xl shadow-black/30"
//           >
//             <div className="col-span-8 space-y-2">
//               <span className="text-[#DFA119] text-[8px] sm:text-xs font-black tracking-widest uppercase block">
//                 Emergency Isolation
//               </span>
//               <h2 className="text-base sm:text-4xl font-black text-white tracking-tight">
//                 Infestation Getting Out of Hand?
//               </h2>
//               <p className="text-gray-300 text-[8px] sm:text-sm max-w-xl leading-relaxed">
//                 Skip the delay lines. Dial direct to secure a responsive slot.
//               </p>
//             </div>

//             <div className="col-span-4 flex flex-col gap-2 sm:gap-3 w-full">
//               <motion.a
//                 whileHover={{ scale: 1.04 }}
//                 whileTap={{ scale: 0.96 }}
//                 href="tel:07448101275"
//                 className="bg-[#DFA119] hover:bg-[#009494] text-white text-center py-2 sm:py-3 px-2 sm:px-4 rounded-xl font-black text-[7px] sm:text-xs uppercase tracking-widest transition-all block w-full"
//               >
//                 📞 Call
//               </motion.a>

//               <motion.button
//                 whileHover={{ scale: 1.04 }}
//                 whileTap={{ scale: 0.96 }}
//                 onClick={() => navigate("/contact-us")}
//                 className="bg-transparent hover:bg-[#009494] text-white border border-[#009494]/50 text-center py-2 sm:py-3 px-2 sm:px-4 rounded-xl font-black text-[7px] sm:text-xs uppercase tracking-widest transition-all block w-full cursor-pointer"
//               >
//                 Book Online
//               </motion.button>
//             </div>
//           </motion.div>
//         </div>
//       </motion.section>
//     </main>
//   );
// };

// export default Home;




















// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   motion,
//   useMotionValue,
//   useTransform,
//   animate,
//   useInView,
// } from "framer-motion";
// // 1. Toaster ko yahan import karein 👇
// import toast, { Toaster } from "react-hot-toast";

// const colors = {
//   navy: "#0F2133",
//   dark: "#071827",
//   teal: "#009494",
//   gold: "#DFA119",
//   white: "#FFFFFF",
// };

// const homeServices = [
//   {
//     id: 1,
//     title: "Ants Eradication",
//     image: "/images/ants.webp",
//     details:
//       "Targeted pest control treatment to clear out active ant colonies and block entry points to stop them from coming back.",
//   },
//   {
//     id: 2,
//     title: "Bed Bugs Treatment",
//     image: "/images/bedbugs.webp",
//     details:
//       "Complete deep-clean treatments for mattresses, fabrics, and furniture frames using highly safe and practical local methods.",
//   },
//   {
//     id: 3,
//     title: "Carpet Moth Removal",
//     image: "/images/moth.webp",
//     details:
//       "Specialist removal solutions to fully protect your premium carpets, clothing, and interior rugs from severe fiber damage.",
//   },
// ];

// const stats = [
//   { number: 520, suffix: "+", label: "Properties Cleared" },
//   { number: 310, suffix: "+", label: "Regular Contracts" },
//   { number: 650, suffix: "+", label: "Verified Reviews" },
//   { number: 12, suffix: "+", label: "Years in Industry" },
// ];

// const fadeUp = {
//   hidden: { opacity: 0, y: 35 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
// };

// const fadeLeft = {
//   hidden: { opacity: 0, x: -35 },
//   show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } },
// };

// const fadeRight = {
//   hidden: { opacity: 0, x: 35 },
//   show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } },
// };

// const zoomIn = {
//   hidden: { opacity: 0, scale: 0.94 },
//   show: { opacity: 1, scale: 1, transition: { duration: 0.65, ease: "easeOut" } },
// };

// const stagger = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.12 } },
// };

// const Counter = ({ value, suffix }) => {
//   const ref = useRef(null);
//   const motionValue = useMotionValue(0);
//   const rounded = useTransform(motionValue, (latest) => Math.round(latest));
//   const isInView = useInView(ref, { once: true, margin: "-100px" });

//   useEffect(() => {
//     if (isInView) {
//       const controls = animate(motionValue, value, {
//         duration: 2,
//         ease: "easeOut",
//       });
//       return controls.stop;
//     }
//   }, [isInView, motionValue, value]);

//   return (
//     <span ref={ref} className="font-black text-lg sm:text-5xl tracking-tight text-white">
//       <motion.span>{rounded}</motion.span>
//       {suffix}
//     </span>
//   );
// };

// const Home = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     postcode: "",
//     phone: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [phoneError, setPhoneError] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     if (e.target.name === "phone") setPhoneError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.phone.trim()) {
//       setPhoneError("Phone number is missing");
//       return;
//     }

//     setLoading(true);

//     toast.promise(
//       axios.post("http://localhost:5000/api/callback", formData),
//       {
//         loading: "Processing callback sync...",
//         success: () => {
//           setFormData({ name: "", postcode: "", phone: "" });
//           setLoading(false);
//           return "Request logged successfully! 📞";
//         },
//         error: (error) => {
//           setLoading(false);
//           return error.response?.data?.message || "Connection error. Retry.";
//         },
//       },
//       {
//         style: { fontFamily: "sans-serif", fontSize: "13px" },
//         success: { style: { background: colors.navy, color: colors.white } },
//         error: { style: { background: colors.gold, color: colors.white } },
//       }
//     );
//   };

//   return (
//     <main className="bg-[#071827] text-white min-h-screen font-sans antialiased overflow-hidden">
//       {/* 2. Toaster Component ko yahan add kar diya takay popup nazar aaye 👇 */}
//       <Toaster position="top-right" reverseOrder={false} />

//       {/* HERO */}
//       <motion.section
//         initial="hidden"
//         animate="show"
//         variants={stagger}
//         className="relative bg-[#0F2133] pt-14 sm:pt-24 pb-10 sm:pb-16 overflow-hidden border-b border-[#009494]/30"
//       >
//         <motion.div
//           animate={{ rotate: 360 }}
//           transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
//           className="absolute -top-24 -right-24 sm:-top-32 sm:-right-32 w-52 h-52 sm:w-80 sm:h-80 rounded-full border-[22px] sm:border-[35px] border-[#DFA119]/20"
//         />

//         <motion.div
//           animate={{ y: [0, -20, 0] }}
//           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -bottom-20 -left-20 sm:-bottom-24 sm:-left-24 w-52 h-52 sm:w-72 sm:h-72 rounded-full bg-[#009494]/20 blur-3xl"
//         />

//         <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
//           <div className="absolute inset-0 bg-[radial-gradient(#009494_1px,transparent_1px)] [background-size:24px_24px]" />
//         </div>

//         <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 relative z-10">
//           <div className="grid grid-cols-12 gap-3 sm:gap-8 items-center mb-8 sm:mb-16">
//             <motion.div
//               variants={fadeLeft}
//               className="col-span-3 flex flex-col gap-2 sm:gap-3 border-l-2 border-[#009494]/30 pl-2 sm:pl-4"
//             >
//               <motion.div
//                 whileHover={{ x: 8, scale: 1.03 }}
//                 className="bg-[#071827]/70 border border-[#009494]/25 p-2 sm:p-3 rounded-xl backdrop-blur-sm"
//               >
//                 <span className="text-[#009494] text-[8px] sm:text-xs font-black block">
//                   AREA COVERAGE
//                 </span>
//                 <p className="text-gray-300 text-[7px] sm:text-xs mt-1 leading-tight">
//                   Morden, Greater London & Surrounding Sectors.
//                 </p>
//               </motion.div>

//               <motion.div
//                 whileHover={{ x: 8, scale: 1.03 }}
//                 className="bg-[#071827]/70 border border-[#DFA119]/25 p-2 sm:p-3 rounded-xl backdrop-blur-sm"
//               >
//                 <span className="text-[#DFA119] text-[8px] sm:text-xs font-black block">
//                   RESPONSE METRIC
//                 </span>
//                 <p className="text-gray-300 text-[7px] sm:text-xs mt-1 leading-tight">
//                   Direct dispatch within 60 minutes.
//                 </p>
//               </motion.div>
//             </motion.div>

//             <motion.div variants={fadeUp} className="col-span-9 space-y-3 sm:space-y-5 text-left">
//               <motion.div
//                 variants={zoomIn}
//                 className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#071827]/70 border border-[#009494]/30 px-2 sm:px-3 py-1 rounded-full text-white text-[8px] sm:text-xs font-medium"
//               >
//                 <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#009494] animate-pulse" />
//                 Morden Pest Treatment Center
//               </motion.div>

//               <motion.h1
//                 variants={fadeUp}
//                 className="text-xl sm:text-6xl font-black text-white tracking-tight leading-none max-w-4xl"
//               >
//                 Pest Treatment in Direct Residential &{" "}
//                 <span className="text-[#009494]">Commercial Property </span>{" "}
                
//               </motion.h1>

//               <motion.p
//                 variants={fadeUp}
//                 className="text-gray-300 text-[10px] sm:text-base max-w-2xl leading-relaxed"
//               >
//                 SafeSphere Services eliminates active infestations across residential setups and business infrastructure.
//               </motion.p>
//             </motion.div>
//           </div>

//           <motion.div
//             variants={zoomIn}
//             whileHover={{ y: -5 }}
//             className="bg-[#071827] rounded-2xl border border-[#009494]/30 shadow-2xl shadow-black/30 p-3 sm:p-8"
//           >
//             <div className="mb-3 sm:mb-4">
//               <h2 className="text-xs sm:text-lg font-black text-white uppercase tracking-wider">
//                 Instant Callback Request
//               </h2>
//               <p className="text-[8px] sm:text-xs text-gray-300">
//                 Provide local details to verify operational schedule slots.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="grid grid-cols-4 gap-2 sm:gap-4 items-end">
//               <div className="space-y-1">
//                 <label className="text-[7px] sm:text-[11px] uppercase tracking-wider font-extrabold text-[#DFA119]">
//                   Your Name
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="John"
//                   required
//                   className="w-full bg-[#0F2133] border border-[#009494]/30 rounded-lg px-2 sm:px-3 py-2 text-[8px] sm:text-xs outline-none focus:border-[#DFA119] text-white placeholder:text-gray-400 font-medium"
//                 />
//               </div>

//               <div className="space-y-1">
//                 <label className="text-[7px] sm:text-[11px] uppercase tracking-wider font-extrabold text-[#DFA119]">
//                   Postcode
//                 </label>
//                 <input
//                   type="text"
//                   name="postcode"
//                   value={formData.postcode}
//                   onChange={handleChange}
//                   placeholder="SM4"
//                   required
//                   className="w-full bg-[#0F2133] border border-[#009494]/30 rounded-lg px-2 sm:px-3 py-2 text-[8px] sm:text-xs outline-none focus:border-[#DFA119] text-white placeholder:text-gray-400 font-medium"
//                 />
//               </div>

//               <div className="space-y-1">
//                 <label className="text-[7px] sm:text-[11px] uppercase tracking-wider font-extrabold text-[#DFA119]">
//                   Phone
//                 </label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="Number"
//                   required
//                   className={`w-full bg-[#0F2133] border rounded-lg px-2 sm:px-3 py-2 text-[8px] sm:text-xs outline-none text-white placeholder:text-gray-400 font-medium ${
//                     phoneError ? "border-red-500" : "border-[#009494]/30 focus:border-[#DFA119]"
//                   }`}
//                 />
//               </div>

//               <motion.button
//                 whileHover={{ scale: 1.04 }}
//                 whileTap={{ scale: 0.96 }}
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-[#009494] hover:bg-[#DFA119] text-white py-2 rounded-lg font-bold tracking-widest text-[7px] sm:text-[11px] uppercase transition-all disabled:opacity-50 cursor-pointer shadow-md shadow-[#009494]/20"
//               >
//                 {loading ? "Syncing..." : "Get Callback"}
//               </motion.button>
//             </form>

//             {phoneError && <p className="text-red-400 text-xs font-bold mt-2">⚠️ {phoneError}</p>}
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* ABOUT */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.25 }}
//         variants={stagger}
//         className="py-12 sm:py-24 bg-[#071827] relative border-b border-[#009494]/20"
//       >
//         <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#009494_1px,transparent_1px)] [background-size:26px_26px]" />

//         <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 relative z-10">
//           <div className="relative flex flex-col gap-6 sm:gap-10 items-center">

//             {/* IMAGE */}
//             <motion.div
//               variants={fadeUp}
//               whileHover={{ scale: 1.02 }}
//               className="relative h-[260px] sm:h-[500px] w-full max-w-5xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl shadow-black/30 group border border-[#009494]/30"
//             >
//               <img
//                 src="/images/about/about1.webp"
//                 alt="SafeSphere functional pest control site assessment"
//                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//               />

//               <div className="absolute inset-0 bg-gradient-to-t from-[#071827]/90 via-[#0F2133]/30 to-transparent" />

//               <motion.div
//                 initial={{ opacity: 0, y: 25 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.4 }}
//                 viewport={{ once: true }}
//                 className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 bg-[#071827]/95 backdrop-blur p-2 sm:p-4 rounded-xl border border-[#009494]/30 max-w-[140px] sm:max-w-xs"
//               >
//                 <span className="text-[6px] sm:text-[10px] font-black tracking-widest uppercase text-[#DFA119] block">
//                   OPERATIONAL MOTTO
//                 </span>

//                 <p className="text-[7px] sm:text-xs text-white font-bold mt-1 leading-tight">
//                   Direct treatment strategies, clean records.
//                 </p>
//               </motion.div>
//             </motion.div>

//             {/* CONTENT */}
//             <motion.div
//               variants={fadeUp}
//               className="w-full max-w-5xl bg-[#0F2133] p-4 sm:p-10 rounded-2xl shadow-xl shadow-black/30 border border-[#009494]/30 space-y-4 sm:space-y-6 relative z-10"
//             >
//               <div>
//                 <span className="text-[#DFA119] text-[7px] sm:text-xs font-extrabold tracking-widest uppercase block mb-1">
//                   PROVEN BACKGROUND
//                 </span>

//                 <h2 className="text-lg sm:text-3xl font-black text-white tracking-tight leading-tight">
//                   Protecting Residential and Commercial Spaces From Pests.
//                 </h2>
//               </div>

//               <p className="text-gray-300 text-[10px] sm:text-sm leading-relaxed">
//                 SafeSphere Services delivers comprehensive pest control treatments
//                 without technical friction or hidden strings.
//               </p>

//               <div className="border-t border-[#009494]/30 pt-3 sm:pt-4 space-y-2 sm:space-y-3">
//                 {[
//                   {
//                     title: "Comprehensive Space Cleanouts",
//                     text: "Safe treatment frameworks tailored for safety standards.",
//                     color: "#009494",
//                   },
//                   {
//                     title: "Certified Local Technicians",
//                     text: "Experienced management deployed direct within local areas.",
//                     color: "#DFA119",
//                   },
//                 ].map((item, index) => (
//                   <motion.div
//                     key={index}
//                     whileHover={{ x: 8 }}
//                     className="flex gap-2 sm:gap-3 items-start"
//                   >
//                     <div
//                       className="w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[8px] sm:text-xs font-bold shrink-0"
//                       style={{
//                         backgroundColor: `${item.color}20`,
//                         color: item.color,
//                       }}
//                     >
//                       ✓
//                     </div>

//                     <div>
//                       <h4 className="text-[9px] sm:text-xs font-black text-white">
//                         {item.title}
//                       </h4>

//                       <p className="text-gray-300 text-[8px] sm:text-[11px] leading-tight">
//                         {item.text}
//                       </p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>

//               <motion.button
//                 whileHover={{ scale: 1.04 }}
//                 whileTap={{ scale: 0.96 }}
//                 onClick={() => navigate("/about-us")}
//                 className="inline-flex items-center gap-1 sm:gap-2 border-2 border-[#009494] text-white hover:bg-[#009494] px-3 sm:px-5 py-1.5 sm:py-2 rounded-lg font-black text-[8px] sm:text-xs uppercase tracking-wider transition-all cursor-pointer"
//               >
//                 Learn History <span>→</span>
//               </motion.button>
//             </motion.div>

//           </div>
//         </div>
//       </motion.section>

//       {/* SERVICES */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.2 }}
//         variants={stagger}
//         className="py-12 sm:py-24 bg-[#0F2133] border-t border-b border-[#009494]/20 relative"
//       >
//         <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(135deg,#009494_1px,transparent_1px)] [background-size:28px_28px]" />

//         <div className="max-w-5xl mx-auto px-2 sm:px-4 relative z-10">
//           <motion.div variants={fadeUp} className="text-center max-w-xl mx-auto mb-8 sm:mb-16">
//             <span className="text-[#DFA119] text-[8px] sm:text-xs font-black uppercase tracking-[0.25em]">
//               SafeSphere Services
//             </span>
//             <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight mt-2">
//               Available Services
//             </h2>
//             <p className="text-[9px] sm:text-xs text-gray-300 mt-2">
//               Select a targeted service track to fix your structural issue permanently.
//             </p>
//           </motion.div>

//           <div className="space-y-4 sm:space-y-8">
//             {homeServices.map((service, idx) => (
//               <motion.div
//                 variants={fadeUp}
//                 whileHover={{ y: -8, scale: 1.01 }}
//                 whileTap={{ scale: 0.98 }}
//                 key={service.id}
//                 onClick={() => navigate("/contact-us")}
//                 className="bg-[#071827] rounded-2xl border border-[#009494]/30 p-3 sm:p-6 shadow-xl shadow-black/25 hover:shadow-[#009494]/20 transition-all duration-300 cursor-pointer group grid grid-cols-12 gap-3 sm:gap-6 items-center"
//               >
//                 <div
//                   className={`col-span-4 h-28 sm:h-40 w-full rounded-xl overflow-hidden relative border border-[#009494]/20 ${
//                     idx % 2 === 1 ? "order-last" : ""
//                   }`}
//                 >
//                   <img
//                     src={service.image}
//                     alt={service.title}
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#071827]/40 to-transparent" />
//                 </div>

//                 <div className="col-span-8 space-y-1 sm:space-y-2 text-left">
//                   <h3 className="text-sm sm:text-xl font-black text-white group-hover:text-[#DFA119] transition-colors">
//                     {service.title}
//                   </h3>
//                   <p className="text-gray-300 text-[8px] sm:text-sm leading-relaxed">
//                     {service.details}
//                   </p>
//                   <div className="pt-1 sm:pt-2 flex items-center gap-1.5 text-[7px] sm:text-xs font-black text-[#009494] group-hover:text-[#DFA119] uppercase tracking-wider transition-colors">
//                     Book Your Inspection{" "}
//                     <span className="group-hover:translate-x-1 transition-transform">➔</span>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>

//           <motion.div variants={fadeUp} className="text-center mt-6 sm:mt-10">
//             <motion.button
//               whileHover={{ scale: 1.04 }}
//               whileTap={{ scale: 0.96 }}
//               onClick={() => navigate("/services")}
//               className="bg-[#009494] hover:bg-[#DFA119] text-white font-extrabold text-[8px] sm:text-xs uppercase tracking-widest px-5 sm:px-8 py-3 sm:py-3.5 rounded-xl shadow-md transition-all"
//             >
//               View Our Services
//             </motion.button>
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* COUNTERS */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.25 }}
//         variants={stagger}
//         className="py-10 sm:py-16 bg-[#071827] border-b border-[#009494]/20"
//       >
//         <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
//           <div className="grid grid-cols-4 gap-3 sm:gap-8">
//             {stats.map((item, index) => (
//               <motion.div
//                 variants={fadeUp}
//                 whileHover={{ y: -6 }}
//                 key={index}
//                 className="border-l-4 border-[#009494] pl-2 sm:pl-4 py-1"
//               >
//                 <Counter value={item.number} suffix={item.suffix} />
//                 <p className="text-[#DFA119] font-extrabold text-[7px] sm:text-[11px] uppercase tracking-wider mt-1 leading-tight">
//                   {item.label}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* CTA */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.25 }}
//         variants={zoomIn}
//         className="py-12 sm:py-20 bg-[#0F2133] relative overflow-hidden"
//       >
//         <motion.div
//           animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
//           transition={{ duration: 6, repeat: Infinity }}
//           className="absolute top-10 right-10 w-32 h-32 sm:w-44 sm:h-44 bg-[#DFA119]/20 rounded-full blur-3xl"
//         />

//         <motion.div
//           animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
//           transition={{ duration: 7, repeat: Infinity }}
//           className="absolute bottom-10 left-10 w-32 h-32 sm:w-44 sm:h-44 bg-[#009494]/20 rounded-full blur-3xl"
//         />

//         <div className="max-w-6xl mx-auto px-2 sm:px-4 lg:px-8 relative z-10">
//           <motion.div
//             whileHover={{ y: -5 }}
//             className="bg-[#071827] border border-[#009494]/30 rounded-3xl p-4 sm:p-12 grid grid-cols-12 gap-3 sm:gap-8 items-center shadow-xl shadow-black/30"
//           >
//             <div className="col-span-8 space-y-2">
//               <span className="text-[#DFA119] text-[8px] sm:text-xs font-black tracking-widest uppercase block">
//                 Emergency Isolation
//               </span>
//               <h2 className="text-base sm:text-4xl font-black text-white tracking-tight">
//                 Infestation Getting Out of Hand?
//               </h2>
//               <p className="text-gray-300 text-[8px] sm:text-sm max-w-xl leading-relaxed">
//                 Skip the delay lines. Dial direct to secure a responsive slot.
//               </p>
//             </div>

//             <div className="col-span-4 flex flex-col gap-2 sm:gap-3 w-full">
//               <motion.a
//                 whileHover={{ scale: 1.04 }}
//                 whileTap={{ scale: 0.96 }}
//                 href="tel:07448101275"
//                 className="bg-[#DFA119] hover:bg-[#009494] text-white text-center py-2 sm:py-3 px-2 sm:px-4 rounded-xl font-black text-[7px] sm:text-xs uppercase tracking-widest transition-all block w-full"
//               >
//                 📞 Call
//               </motion.a>

//               <motion.button
//                 whileHover={{ scale: 1.04 }}
//                 whileTap={{ scale: 0.96 }}
//                 onClick={() => navigate("/contact-us")}
//                 className="bg-transparent hover:bg-[#009494] text-white border border-[#009494]/50 text-center py-2 sm:py-3 px-2 sm:px-4 rounded-xl font-black text-[7px] sm:text-xs uppercase tracking-widest transition-all block w-full cursor-pointer"
//               >
//                 Book Online
//               </motion.button>
//             </div>
//           </motion.div>
//         </div>
//       </motion.section>
//     </main>
//   );
// };

// export default Home;











import React from 'react'
import HeroSection from '../components/HeroSection'
import StatsSection from '../components/StatsSection'
import IronServices from '../components/IronServices'
import IronFeatures from '../components/IronFeatures'
import IronCallback from '../components/IronCallback'

const Home = () => {
  return (
    <div>
      <HeroSection/>
      <StatsSection/>
      <IronServices/>
      <IronFeatures/>
      <IronCallback/>
    </div>
  )
}

export default Home