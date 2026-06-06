



// import { useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import {
//   motion,
//   useMotionValue,
//   useTransform,
//   animate,
//   useInView,
// } from "framer-motion";
// import { ShieldCheck, CalendarRange, Trash2, Receipt } from "lucide-react";

// const brandFeatures = [
//   {
//     icon: <ShieldCheck className="w-5 h-5 text-white" />,
//     title: "Guaranteed Property Exclusion",
//     text: "We build direct structural barriers to block active pest entry points permanently. We focus on fixing the core layout issue, not just temporary setups.",
//   },
//   {
//     icon: <CalendarRange className="w-5 h-5 text-white" />,
//     title: "Reliable Management Contracts",
//     text: "Tailored continuous monitoring setups for residential structures and business properties to guarantee ongoing defense and complete pest-free status.",
//   },
//   {
//     icon: <Trash2 className="w-5 h-5 text-white" />,
//     title: "Total Space Pest Removal",
//     text: "We handle the complete local spectrum including dedicated Ants Eradication, Bed Bugs Treatments, and deep Carpet Moth Removal with maximum safety layers.",
//   },
//   {
//     icon: <Receipt className="w-5 h-5 text-white" />,
//     title: "Transparent Fixed Pricing",
//     text: "Straightforward quotes provided directly after our on-site inspection. Exceptional service through practical, long-term treatments without hidden tracking fees.",
//   },
// ];

// const stats = [
//   { number: 850, suffix: "+", label: "Pest Projects Done" },
//   { number: 2, suffix: "k+", label: "Happy Customers" },
//   { number: 1000, suffix: "+", label: "Client Reviews" },
//   { number: 15, suffix: "+", label: "Years Experience" },
// ];

// const fadeUp = {
//   hidden: { opacity: 0, y: 45 },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.75, ease: "easeOut" },
//   },
// };

// const fadeLeft = {
//   hidden: { opacity: 0, x: -45 },
//   show: {
//     opacity: 1,
//     x: 0,
//     transition: { duration: 0.75, ease: "easeOut" },
//   },
// };

// const fadeRight = {
//   hidden: { opacity: 0, x: 45 },
//   show: {
//     opacity: 1,
//     x: 0,
//     transition: { duration: 0.75, ease: "easeOut" },
//   },
// };

// const zoomIn = {
//   hidden: { opacity: 0, scale: 0.92 },
//   show: {
//     opacity: 1,
//     scale: 1,
//     transition: { duration: 0.75, ease: "easeOut" },
//   },
// };

// const stagger = {
//   hidden: {},
//   show: {
//     transition: {
//       staggerChildren: 0.14,
//     },
//   },
// };

// const Counter = ({ value, suffix }) => {
//   const ref = useRef(null);
//   const motionValue = useMotionValue(0);
//   const rounded = useTransform(motionValue, (latest) => Math.round(latest));
//   const isInView = useInView(ref, { once: true, margin: "-100px" });

//   useEffect(() => {
//     if (isInView) {
//       const controls = animate(motionValue, value, {
//         duration: 1.8,
//         ease: "easeOut",
//       });
//       return controls.stop;
//     }
//   }, [isInView, motionValue, value]);

//   return (
//     <span ref={ref} className="text-xl sm:text-2xl font-black text-white">
//       <motion.span>{rounded}</motion.span>
//       {suffix}
//     </span>
//   );
// };

// const About = () => {
//   return (
//     <main className="bg-[#071827] text-white font-sans antialiased min-h-screen overflow-hidden">
//       {/* SECTION 1 */}
//       <motion.section
//         initial="hidden"
//         animate="show"
//         variants={stagger}
//         className="relative py-20 lg:py-24 bg-[#0F2133] overflow-hidden border-b border-[#009494]/30"
//       >
//         <div className="absolute inset-0 bg-[radial-gradient(#009494_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

//         <motion.div
//           animate={{ rotate: 360 }}
//           transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
//           className="absolute -top-36 -right-36 w-80 h-80 rounded-full border-[35px] border-[#DFA119]/20"
//         />

//         <motion.div
//           animate={{ y: [0, -22, 0] }}
//           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -bottom-28 -left-28 w-80 h-80 rounded-full bg-[#009494]/20 blur-3xl"
//         />

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//           <div className="grid lg:grid-cols-12 gap-12 items-center">
//             <motion.div
//               variants={fadeLeft}
//               className="lg:col-span-7 space-y-4 text-left"
//             >
//               <motion.div
//                 variants={zoomIn}
//                 className="inline-flex items-center gap-1.5 bg-[#071827]/70 border border-[#009494]/30 px-2.5 py-1 rounded-md"
//               >
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#DFA119]" />
//                 <span className="text-white text-[10px] font-black uppercase tracking-wider">
//                   Safe & Effective Solutions
//                 </span>
//               </motion.div>

//               <motion.h1
//                 variants={fadeUp}
//                 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none"
//               >
//                 We Maintain Clean <br />
//                 <span className="text-[#009494]">Property Standards.</span>
//               </motion.h1>

//               <motion.p
//                 variants={fadeUp}
//                 className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-xl font-medium"
//               >
//                 SafeSphere coordinates straightforward, highly direct pest
//                 control treatments across residential layouts and commercial
//                 setups. No complicated paths—just verified barrier deployments.
//               </motion.p>

//               <motion.div
//                 variants={fadeUp}
//                 className="pt-2 flex flex-wrap items-center gap-4"
//               >
//                 <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
//                   <Link
//                     to="/contact-us"
//                     className="bg-[#009494] hover:bg-[#DFA119] text-white font-black text-xs uppercase tracking-widest px-6 py-3 rounded-lg transition-all shadow-md shadow-[#009494]/20 inline-block"
//                   >
//                     Book Inspection Slot
//                   </Link>
//                 </motion.div>

//                 <div className="text-[11px] font-bold text-gray-300 border-l border-[#009494]/30 pl-4 py-1">
//                   ⚡ Residential & Commercial Pest Solutions
//                 </div>
//               </motion.div>
//             </motion.div>

//             <motion.div
//               variants={fadeRight}
//               className="lg:col-span-5 relative flex justify-center items-center"
//             >
//               <motion.div
//                 whileHover={{ y: -6, scale: 1.02 }}
//                 className="relative w-full max-w-sm h-[280px] rounded-2xl bg-gradient-to-br from-[#071827] to-[#0F2133] border border-[#009494]/30 p-3 shadow-2xl shadow-black/30 overflow-hidden"
//               >
//                 <img
//                   src="/images/about/about3.webp"
//                   alt="SafeSphere Site Assessment"
//                   className="w-full h-full object-cover rounded-xl opacity-60 filter grayscale hover:grayscale-0 transition-all duration-500"
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-[#071827]/60 to-transparent rounded-2xl" />

//                 <motion.div
//                   initial={{ opacity: 0, y: 25 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: 0.4 }}
//                   className="absolute bottom-6 left-6 right-6 bg-[#071827]/95 backdrop-blur p-4 rounded-xl border border-[#009494]/30 shadow-xl flex items-center justify-between"
//                 >
//                   <div>
//                     <span className="text-[9px] font-black tracking-widest text-[#DFA119] block uppercase">
//                       Pest Removel
//                     </span>
//                     <h4 className="text-white font-black text-xs mt-0.5">
//                       Across Morden, London
//                     </h4>
//                   </div>
//                   <div className="bg-[#009494] text-white text-[11px] font-black px-2.5 py-1 rounded">
//                     15 Years
//                   </div>
//                 </motion.div>
//               </motion.div>
//             </motion.div>
//           </div>
//         </div>
//       </motion.section>

//       {/* SECTION 2 */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.25 }}
//         variants={stagger}
//         className="bg-[#071827] border-b border-[#009494]/20 py-6"
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-center md:text-left">
//             {stats.map((item, index) => (
//               <motion.div
//                 variants={fadeUp}
//                 whileHover={{ y: -5 }}
//                 key={index}
//                 className="flex flex-col md:flex-row items-center gap-2 md:border-l md:border-[#009494]/30 md:pl-6 first:border-0"
//               >
//                 <Counter value={item.number} suffix={item.suffix} />
//                 <span className="text-[#DFA119] text-[10px] font-black uppercase tracking-wider">
//                   {item.label}
//                 </span>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* SECTION 3 */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.2 }}
//         variants={stagger}
//         className="py-20 bg-[#0F2133] text-white relative border-b border-[#009494]/20"
//       >
//         <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(135deg,#009494_1px,transparent_1px)] [background-size:28px_28px]" />

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//           <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
//             <motion.div variants={fadeLeft} className="lg:col-span-7 space-y-10">
//               <div className="text-left border-b-2 border-[#DFA119] pb-2 max-w-[200px]">
//                 <h2 className="text-2xl font-black tracking-tight text-white uppercase">
//                   Why Choose Us
//                 </h2>
//               </div>

//               <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8 text-left">
//                 {brandFeatures.map((feat, index) => (
//                   <motion.div
//                     variants={fadeUp}
//                     whileHover={{ x: 8 }}
//                     key={index}
//                     className="flex gap-4 items-start"
//                   >
//                     <div className="w-10 h-10 shrink-0 bg-[#DFA119] rounded-md flex items-center justify-center shadow-md shadow-[#DFA119]/20">
//                       {feat.icon}
//                     </div>
//                     <div className="space-y-1">
//                       <h3 className="text-sm font-black tracking-tight text-white uppercase">
//                         {feat.title}
//                       </h3>
//                       <p className="text-gray-300 text-xs leading-relaxed font-medium">
//                         {feat.text}
//                       </p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>

//             <motion.div variants={fadeRight} className="lg:col-span-5 space-y-6 text-left">
//               <div className="border-b-2 border-[#009494] pb-2 max-w-[200px]">
//                 <h2 className="text-2xl font-black tracking-tight text-white uppercase">
//                   Who We Are
//                 </h2>
//               </div>

//               <motion.div
//                 whileHover={{ y: -6, scale: 1.02 }}
//                 className="rounded-xl overflow-hidden shadow-xl shadow-black/25 border border-[#009494]/30 bg-[#071827] h-[230px] relative group"
//               >
//                 <img
//                   src="/images/about/about2.webp"
//                   alt="SafeSphere clean local treatment field operations"
//                   className="w-full h-full  object-center transition-transform duration-500 group-hover:scale-105"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-[#071827]/70 via-transparent to-transparent" />
//               </motion.div>

//               <motion.div variants={fadeUp} className="space-y-3">
//                 <p className="text-xs font-bold leading-relaxed text-white">
//                   <span className="text-[#009494] font-black text-sm">
//                     SafeSphere Services
//                   </span>{" "}
//                   stands as the highest benchmark in direct localized pest
//                   management.
//                 </p>
//                 <p className="text-gray-300 text-xs leading-relaxed font-medium">
//                   We are a dedicated local team exclusively focused on
//                   safeguarding the structural integrity and daily comfort of
//                   properties within our coverage layout. Our expertise maps out
//                   clear target treatments, verified clearance parameters, and
//                   comprehensive barrier protection ensuring that your residential
//                   space or commercial setup remains thoroughly shielded from
//                   intrusion.
//                 </p>
//               </motion.div>
//             </motion.div>
//           </div>
//         </div>
//       </motion.section>

//       {/* SECTION 4 */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.2 }}
//         variants={stagger}
//         className="py-20 bg-[#071827] border-t border-[#009494]/20 relative"
//       >
//         <div className="absolute inset-0 bg-[radial-gradient(#009494_1px,transparent_1px)] [background-size:30px_30px] opacity-10 pointer-events-none" />

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left relative z-10">
//           <motion.div variants={fadeUp} className="max-w-xl mb-12">
//             <span className="text-[#DFA119] font-black text-[10px] uppercase tracking-widest block">
//               // Action Framework
//             </span>
//             <h2 className="text-2xl font-black tracking-tight text-white">
//               Our Execution Methodology
//             </h2>
//           </motion.div>

//           <div className="grid md:grid-cols-3 gap-6 relative">
//             {[
//               {
//                 no: "1",
//                 title: "Comprehensive Space Check",
//                 text: "We review active operational perimeters, checking root layouts to locate vulnerabilities without complicated guesswork paths.",
//                 bg: "#009494",
//               },
//               {
//                 no: "2",
//                 title: "Targeted Safe Cleanout",
//                 text: "Deploying high-impact targeted control solutions precisely configured around safety norms for residential occupants.",
//                 bg: "#DFA119",
//               },
//               {
//                 no: "3",
//                 title: "Structural Defense Lock",
//                 text: "Providing final verification, smart proofing, and structural protection guidance to maintain permanent space integrity.",
//                 bg: "#009494",
//               },
//             ].map((step) => (
//               <motion.div
//                 variants={fadeUp}
//                 whileHover={{ y: -8, scale: 1.02 }}
//                 key={step.no}
//                 className="bg-[#0F2133] p-5 rounded-xl border border-[#009494]/30 shadow-xl shadow-black/20 space-y-2"
//               >
//                 <span
//                   className="text-[10px] font-black text-white w-5 h-5 rounded-md flex items-center justify-center"
//                   style={{ backgroundColor: step.bg }}
//                 >
//                   {step.no}
//                 </span>
//                 <h3 className="text-xs font-black text-white uppercase">
//                   {step.title}
//                 </h3>
//                 <p className="text-gray-300 text-xs leading-relaxed font-medium">
//                   {step.text}
//                 </p>
//               </motion.div>
//             ))}
//           </div>

//           <motion.div
//             variants={zoomIn}
//             whileHover={{ y: -5 }}
//             className="mt-12 bg-[#0F2133] rounded-xl border border-[#009494]/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl shadow-black/20"
//           >
//             <div>
//               <h4 className="text-xs font-black text-white uppercase">
//                 Need a direct structural layout setup?
//               </h4>
//               <p className="text-gray-300 text-xs mt-0.5">
//                 Secure a practical appointment slot with a direct local
//                 operator.
//               </p>
//             </div>

//             <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
//               <Link
//                 to="/contact-us"
//                 className="bg-[#009494] hover:bg-[#DFA119] text-white font-black text-xs uppercase tracking-widest px-6 py-3 rounded-lg transition-all shadow-sm shrink-0 inline-block"
//               >
//                 Book Appointment
//               </Link>
//             </motion.div>
//           </motion.div>
//         </div>
//       </motion.section>
//     </main>
//   );
// };

// export default About;
















// import { useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import {
//   motion,
//   useMotionValue,
//   useTransform,
//   animate,
//   useInView,
// } from "framer-motion";
// import { ShieldCheck, CalendarRange, Trash2, Receipt } from "lucide-react";

// const brandFeatures = [
//   {
//     icon: <ShieldCheck className="w-5 h-5 text-white" />,
//     title: "Guaranteed Property Exclusion",
//     text: "We build direct structural barriers to block active pest entry points permanently. We focus on fixing the core layout issue, not just temporary setups.",
//   },
//   {
//     icon: <CalendarRange className="w-5 h-5 text-white" />,
//     title: "Reliable Management Contracts",
//     text: "Tailored continuous monitoring setups for residential structures and business properties to guarantee ongoing defense and complete pest-free status.",
//   },
//   {
//     icon: <Trash2 className="w-5 h-5 text-white" />,
//     title: "Total Space Pest Removal",
//     text: "We handle the complete local spectrum including dedicated Ants Eradication, Bed Bugs Treatments, and deep Carpet Moth Removal with maximum safety layers.",
//   },
//   {
//     icon: <Receipt className="w-5 h-5 text-white" />,
//     title: "Transparent Fixed Pricing",
//     text: "Straightforward quotes provided directly after our on-site inspection. Exceptional service through practical, long-term treatments without hidden tracking fees.",
//   },
// ];

// const stats = [
//   { number: 850, suffix: "+", label: "Pest Projects Done" },
//   { number: 2, suffix: "k+", label: "Happy Customers" },
//   { number: 1000, suffix: "+", label: "Client Reviews" },
//   { number: 15, suffix: "+", label: "Years Experience" },
// ];

// const fadeUp = {
//   hidden: { opacity: 0, y: 45 },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.75, ease: "easeOut" },
//   },
// };

// const fadeLeft = {
//   hidden: { opacity: 0, x: -45 },
//   show: {
//     opacity: 1,
//     x: 0,
//     transition: { duration: 0.75, ease: "easeOut" },
//   },
// };

// const fadeRight = {
//   hidden: { opacity: 0, x: 45 },
//   show: {
//     opacity: 1,
//     x: 0,
//     transition: { duration: 0.75, ease: "easeOut" },
//   },
// };

// const zoomIn = {
//   hidden: { opacity: 0, scale: 0.92 },
//   show: {
//     opacity: 1,
//     scale: 1,
//     transition: { duration: 0.75, ease: "easeOut" },
//   },
// };

// const stagger = {
//   hidden: {},
//   show: {
//     transition: {
//       staggerChildren: 0.14,
//     },
//   },
// };

// // REFACTORED COUNTER COMPONENT (FIXED VIEWPORT DETECTION & STEPPING LOGIC)
// const Counter = ({ value, suffix }) => {
//   const ref = useRef(null);
//   const count = useMotionValue(0);
//   const rounded = useTransform(count, (latest) => Math.round(latest));
  
//   // margin ko "-20px" kiya hai taaki responsive viewport par choti screens par bhi trigger ho sake
//   const isInView = useInView(ref, { once: true, margin: "-20px" });

//   useEffect(() => {
//     if (isInView) {
//       const controls = animate(count, value, {
//         duration: 2,
//         ease: "easeOut",
//       });
//       return controls.stop;
//     }
//   }, [isInView, count, value]);

//   return (
//     <span ref={ref} className="text-xl sm:text-2xl font-black text-white inline-flex items-center">
//       <motion.span>{rounded}</motion.span>
//       <span>{suffix}</span>
//     </span>
//   );
// };

// const About = () => {
//   return (
//     <main className="bg-[#071827] text-white font-sans antialiased min-h-screen overflow-hidden">
//       {/* SECTION 1 */}
//       <motion.section
//         initial="hidden"
//         animate="show"
//         variants={stagger}
//         className="relative py-20 lg:py-24 bg-[#0F2133] overflow-hidden border-b border-[#009494]/30"
//       >
//         <div className="absolute inset-0 bg-[radial-gradient(#009494_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

//         <motion.div
//           animate={{ rotate: 360 }}
//           transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
//           className="absolute -top-36 -right-36 w-80 h-80 rounded-full border-[35px] border-[#DFA119]/20"
//         />

//         <motion.div
//           animate={{ y: [0, -22, 0] }}
//           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -bottom-28 -left-28 w-80 h-80 rounded-full bg-[#009494]/20 blur-3xl"
//         />

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//           <div className="grid lg:grid-cols-12 gap-12 items-center">
//             <motion.div
//               variants={fadeLeft}
//               className="lg:col-span-7 space-y-4 text-left"
//             >
//               <motion.div
//                 variants={zoomIn}
//                 className="inline-flex items-center gap-1.5 bg-[#071827]/70 border border-[#009494]/30 px-2.5 py-1 rounded-md"
//               >
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#DFA119]" />
//                 <span className="text-white text-[10px] font-black uppercase tracking-wider">
//                   Safe & Effective Solutions
//                 </span>
//               </motion.div>

//               <motion.h1
//                 variants={fadeUp}
//                 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none"
//               >
//                 We Maintain Clean <br />
//                 <span className="text-[#009494]">Property Standards.</span>
//               </motion.h1>

//               <motion.p
//                 variants={fadeUp}
//                 className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-xl font-medium"
//               >
//                 SafeSphere coordinates straightforward, highly direct pest
//                 control treatments across residential layouts and commercial
//                 setups. No complicated paths—just verified barrier deployments.
//               </motion.p>

//               <motion.div
//                 variants={fadeUp}
//                 className="pt-2 flex flex-wrap items-center gap-4"
//               >
//                 <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
//                   <Link
//                     to="/contact-us"
//                     className="bg-[#009494] hover:bg-[#DFA119] text-white font-black text-xs uppercase tracking-widest px-6 py-3 rounded-lg transition-all shadow-md shadow-[#009494]/20 inline-block"
//                   >
//                     Book Inspection Slot
//                   </Link>
//                 </motion.div>

//                 <div className="text-[11px] font-bold text-gray-300 border-l border-[#009494]/30 pl-4 py-1">
//                   ⚡ Residential & Commercial Pest Solutions
//                 </div>
//               </motion.div>
//             </motion.div>

//             <motion.div
//               variants={fadeRight}
//               className="lg:col-span-5 relative flex justify-center items-center"
//             >
//               <motion.div
//                 whileHover={{ y: -6, scale: 1.02 }}
//                 className="relative w-full max-w-sm h-[280px] rounded-2xl bg-gradient-to-br from-[#071827] to-[#0F2133] border border-[#009494]/30 p-3 shadow-2xl shadow-black/30 overflow-hidden"
//               >
//                 <img
//                   src="/images/about/about3.webp"
//                   alt="SafeSphere Site Assessment"
//                   className="w-full h-full object-cover rounded-xl opacity-60 filter grayscale hover:grayscale-0 transition-all duration-500"
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-[#071827]/60 to-transparent rounded-2xl" />

//                 <motion.div
//                   initial={{ opacity: 0, y: 25 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: 0.4 }}
//                   className="absolute bottom-6 left-6 right-6 bg-[#071827]/95 backdrop-blur p-4 rounded-xl border border-[#009494]/30 shadow-xl flex items-center justify-between"
//                 >
//                   <div>
//                     <span className="text-[9px] font-black tracking-widest text-[#DFA119] block uppercase">
//                       Pest Removal
//                     </span>
//                     <h4 className="text-white font-black text-xs mt-0.5">
//                       Across Morden, London
//                     </h4>
//                   </div>
//                   <div className="bg-[#009494] text-white text-[11px] font-black px-2.5 py-1 rounded">
//                     15 Years
//                   </div>
//                 </motion.div>
//               </motion.div>
//             </motion.div>
//           </div>
//         </div>
//       </motion.section>

//       {/* SECTION 2 */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.1 }}
//         variants={stagger}
//         className="bg-[#071827] border-b border-[#009494]/20 py-8"
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-center md:text-left">
//             {stats.map((item, index) => (
//               <motion.div
//                 variants={fadeUp}
//                 whileHover={{ y: -5 }}
//                 key={index}
//                 className="flex flex-col md:flex-row items-center gap-2 md:border-l md:border-[#009494]/30 md:pl-6 first:border-0"
//               >
//                 <Counter value={item.number} suffix={item.suffix} />
//                 <span className="text-[#DFA119] text-[10px] font-black uppercase tracking-wider">
//                   {item.label}
//                 </span>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* SECTION 3 */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.15 }}
//         variants={stagger}
//         className="py-20 bg-[#0F2133] text-white relative border-b border-[#009494]/20"
//       >
//         <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(135deg,#009494_1px,transparent_1px)] [background-size:28px_28px]" />

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//           <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
//             <motion.div variants={fadeLeft} className="lg:col-span-7 space-y-10">
//               <div className="text-left border-b-2 border-[#DFA119] pb-2 max-w-[200px]">
//                 <h2 className="text-2xl font-black tracking-tight text-white uppercase">
//                   Why Choose Us
//                 </h2>
//               </div>

//               <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8 text-left">
//                 {brandFeatures.map((feat, index) => (
//                   <motion.div
//                     variants={fadeUp}
//                     whileHover={{ x: 8 }}
//                     key={index}
//                     className="flex gap-4 items-start"
//                   >
//                     <div className="w-10 h-10 shrink-0 bg-[#DFA119] rounded-md flex items-center justify-center shadow-md shadow-[#DFA119]/20">
//                       {feat.icon}
//                     </div>
//                     <div className="space-y-1">
//                       <h3 className="text-sm font-black tracking-tight text-white uppercase">
//                         {feat.title}
//                       </h3>
//                       <p className="text-gray-300 text-xs leading-relaxed font-medium">
//                         {feat.text}
//                       </p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>

//             <motion.div variants={fadeRight} className="lg:col-span-5 space-y-6 text-left">
//               <div className="border-b-2 border-[#009494] pb-2 max-w-[200px]">
//                 <h2 className="text-2xl font-black tracking-tight text-white uppercase">
//                   Who We Are
//                 </h2>
//               </div>

//               <motion.div
//                 whileHover={{ y: -6, scale: 1.02 }}
//                 className="rounded-xl overflow-hidden shadow-xl shadow-black/25 border border-[#009494]/30 bg-[#071827] h-[230px] relative group"
//               >
//                 <img
//                   src="/images/about/about2.webp"
//                   alt="SafeSphere clean local treatment field operations"
//                   className="w-full h-full  object-center transition-transform duration-500 group-hover:scale-105"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-[#071827]/70 via-transparent to-transparent" />
//               </motion.div>

//               <motion.div variants={fadeUp} className="space-y-3">
//                 <p className="text-xs font-bold leading-relaxed text-white">
//                   <span className="text-[#009494] font-black text-sm">
//                     SafeSphere Services
//                   </span>{" "}
//                   stands as the highest benchmark in direct localized pest
//                   management.
//                 </p>
//                 <p className="text-gray-300 text-xs leading-relaxed font-medium">
//                   We are a dedicated local team exclusively focused on
//                   safeguarding the structural integrity and daily comfort of
//                   properties within our coverage layout. Our expertise maps out
//                   clear target treatments, verified clearance parameters, and
//                   comprehensive barrier protection ensuring that your residential
//                   space or commercial setup remains thoroughly shielded from
//                   intrusion.
//                 </p>
//               </motion.div>
//             </motion.div>
//           </div>
//         </div>
//       </motion.section>

//       {/* SECTION 4 */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.15 }}
//         variants={stagger}
//         className="py-20 bg-[#071827] border-t border-[#009494]/20 relative"
//       >
//         <div className="absolute inset-0 bg-[radial-gradient(#009494_1px,transparent_1px)] [background-size:30px_30px] opacity-10 pointer-events-none" />

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left relative z-10">
//           <motion.div variants={fadeUp} className="max-w-xl mb-12">
//             <span className="text-[#DFA119] font-black text-[10px] uppercase tracking-widest block">
//               // Action Framework
//             </span>
//             <h2 className="text-2xl font-black tracking-tight text-white">
//               Our Execution Methodology
//             </h2>
//           </motion.div>

//           <div className="grid md:grid-cols-3 gap-6 relative">
//             {[
//               {
//                 no: "1",
//                 title: "Comprehensive Space Check",
//                 text: "We review active operational perimeters, checking root layouts to locate vulnerabilities without complicated guesswork paths.",
//                 bg: "#009494",
//               },
//               {
//                 no: "2",
//                 title: "Targeted Safe Cleanout",
//                 text: "Deploying high-impact targeted control solutions precisely configured around safety norms for residential occupants.",
//                 bg: "#DFA119",
//               },
//               {
//                 no: "3",
//                 title: "Structural Defense Lock",
//                 text: "Providing final verification, smart proofing, and structural protection guidance to maintain permanent space integrity.",
//                 bg: "#009494",
//               },
//             ].map((step) => (
//               <motion.div
//                 variants={fadeUp}
//                 whileHover={{ y: -8, scale: 1.02 }}
//                 key={step.no}
//                 className="bg-[#0F2133] p-5 rounded-xl border border-[#009494]/30 shadow-xl shadow-black/20 space-y-2"
//               >
//                 <span
//                   className="text-[10px] font-black text-white w-5 h-5 rounded-md flex items-center justify-center"
//                   style={{ backgroundColor: step.bg }}
//                 >
//                   {step.no}
//                 </span>
//                 <h3 className="text-xs font-black text-white uppercase">
//                   {step.title}
//                 </h3>
//                 <p className="text-gray-300 text-xs leading-relaxed font-medium">
//                   {step.text}
//                 </p>
//               </motion.div>
//             ))}
//           </div>

//           <motion.div
//             variants={zoomIn}
//             whileHover={{ y: -5 }}
//             className="mt-12 bg-[#0F2133] rounded-xl border border-[#009494]/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl shadow-black/20"
//           >
//             <div>
//               <h4 className="text-xs font-black text-white uppercase">
//                 Need a direct structural layout setup?
//               </h4>
//               <p className="text-gray-300 text-xs mt-0.5">
//                 Secure a practical appointment slot with a direct local
//                 operator.
//               </p>
//             </div>

//             <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
//               <Link
//                 to="/contact-us"
//                 className="bg-[#009494] hover:bg-[#DFA119] text-white font-black text-xs uppercase tracking-widest px-6 py-3 rounded-lg transition-all shadow-sm shrink-0 inline-block"
//               >
//                 Book Appointment
//               </Link>
//             </motion.div>
//           </motion.div>
//         </div>
//       </motion.section>
//     </main>
//   );
// };

// export default About;










import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";

// Framer Motion Strict Animations
const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

// Site Metrics Data
const statsData = [
  { value: "15", suffix: "+", label: "Years in Business" },
  { value: "2", suffix: "K+", label: "Happy Clients" },
  { value: "850", suffix: "+", label: "Pest Jobs Cleared" },
  { value: "100", suffix: "%", label: "Guaranteed Protection" }
];

// 🔢 Dynamic Scroll Counter Component
const AnimatedCounter = ({ value, suffix }) => {
  const ref = useRef(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  
  // margin: "-50px" ensures the animation triggers perfectly when visible on screen
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, parseInt(value, 10), {
        duration: 2, // Animation duration in seconds
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, count, value]);

  return (
    <span ref={ref} className="text-4xl sm:text-6xl font-black text-white/90 tracking-tight inline-flex items-center justify-center lg:justify-start">
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </span>
  );
};

export default function About() {
  return (
    <main className="bg-[#131E29] text-white font-sans antialiased min-h-screen overflow-hidden">
      
      {/* 1️⃣ HEADER BANNER SECTION */}
      <section className="relative h-[380px] sm:h-[440px] flex items-center justify-center overflow-hidden">
        {/* ⬇️ HERO BACKGROUND IMAGE PATH ⬇️ */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('/images/about/hero-bg.webp')",
          }}
        />
        <div className="absolute inset-0 bg-[#131E29]/80 backdrop-blur-[1px]" />

        <div className="relative z-10 text-center space-y-3">
          <motion.h1 
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-5xl sm:text-7xl font-black tracking-tight text-white uppercase select-none"
          >
            About
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="w-16 h-[3px] bg-[#EE6002] mx-auto"
          />
        </div>
      </section>

      {/* 2️⃣ SPLIT LAYOUT CONTENT SECTION */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="py-16 sm:py-24 bg-[#131E29]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            <motion.div variants={fadeLeft} className="lg:col-span-5 text-left">
              <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight leading-none">
                Your Trusted <br />
                <span className="text-[#EE6002] block mt-2">Pest Control Partner</span>
              </h2>
            </motion.div>

            <motion.div variants={fadeRight} className="lg:col-span-7 text-left lg:pt-3">
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium">
                At Ironforce, we provide highly clear, direct, and effective pest control treatments for residential homes and commercial businesses. We don't believe in using temporary workarounds or confusing industry jargon—just straightforward, safe, and absolute eradication of pest threats. Our dedicated technicians are local experts equipped to handle any active infestation quickly and cleanly.
              </p>
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* 3️⃣ PERFORMANCE METRICS MATRICES (Scroll Animation Added Here) */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="py-12 bg-[#182533] border-t border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {statsData.map((stat, i) => (
              <motion.div 
                key={i} 
                variants={fadeUp}
                className="text-center lg:text-left space-y-1"
              >
                {/* Custom Scroll Counter Core logic */}
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <div className="text-xs sm:text-sm font-bold text-gray-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 4️⃣ VISUAL SOLUTIONS SECTION */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="py-20 sm:py-28 bg-[#131E29]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <motion.div variants={fadeLeft} className="lg:col-span-6">
              <div className="relative group overflow-hidden border border-white/5 shadow-2xl">
                {/* ⬇️ FIELD OPERATIONS IMAGE PATH ⬇️ */}
                <img 
                  src="/images/about/ironforce-technician.webp" 
                  alt="Ironforce Pest Control Field Expert Operations"
                  className="w-full h-[320px] sm:h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131E29]/40 to-transparent pointer-events-none" />
              </div>
            </motion.div>

            <motion.div variants={fadeRight} className="lg:col-span-6 text-left space-y-6">
              <div className="space-y-2">
                <span className="text-[#EE6002] font-black text-xs uppercase tracking-widest block">
                  // Professional Standards
                </span>
                <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight leading-none">
                  Definitive <br />
                  <span className="text-white">Pest Solutions</span>
                </h2>
              </div>
              
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium">
                Our tailored systems target active infestation hot-spots permanently. We inspect the entire infrastructure perimeter layout, trace nested entry channels, and deploy highly straightforward structural blockades so pests can never exploit your spaces again. No guesswork, no complex runarounds—just pure field precision.
              </p>
            </motion.div>

          </div>
        </div>
      </motion.section>

    </main>
  );
}


