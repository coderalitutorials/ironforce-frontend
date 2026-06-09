

// import { useState } from "react";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import toast, { Toaster } from "react-hot-toast";

// const colors = {
//   navy: "#0F2133",
//   dark: "#071827",
//   teal: "#009494",
//   gold: "#DFA119",
//   white: "#FFFFFF",
// };

// const fUp = {
//   hidden: { opacity: 0, y: 25 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
// };

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     postcode: "",
//     service: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(null);

//   const services = [
//     "Ants Control", "Bed Bugs Control", "Carpet Moth Control Treatment",
//     "Carpet Beetle Treatment", "Cockroach Control Service", "Rats & Mice Control",
//     "Flea Control", "Wasps Nest Control", "Bumble Bee Control",
//     "Squirrel Control", "Hygiene and Proofing Services", "Birds Control Services",
//     "Pigeons Control Services"
//   ];

//   const faqs = [
//     {
//       question: "How quickly can you treat a pest problem in Morden?",
//       answer: "We offer fast local response times across Morden and surrounding areas. In most urgent cases, we aim to get a specialist to your property on the same day",
//     },
//     {
//       question: "Are your pest control treatments safe for pets and children?",
//       answer: "Yes, safety is our top priority. We use targeted application methods and our technician will advise you if any area needs to be avoided for a short period.",
//     },
//     {
//       question: "Do you offer proofing to stop rodents from returning?",
//       answer: "Yes. We inspect entry routes and can provide proofing such as sealing gaps, mesh installations, and blocking pipes to reduce the chance of return.",
//     },
//     {
//       question: "Will I need more than one visit?",
//       answer: "It depends on the pest type. Some issues can be treated in one visit, while rodents and bed bugs often need a structured 2 to 3 visit program.",
//     },
//     {
//       question: "Do you provide commercial pest control?",
//       answer: "Yes, we work with both domestic and commercial customers, offering discreet treatments and maintenance plans for business properties.",
//     },
//   ];

//   const toggleFaq = (index) => setActiveFaq(activeFaq === index ? null : index);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const loaderToast = toast.loading("Sending your request securely...", {
//       style: {
//         background: colors.navy,
//         color: colors.white,
//         borderRadius: "14px",
//         border: `1px solid ${colors.teal}55`,
//       },
//     });

//     try {
//       const res = await axios.post("http://localhost:5000/api/contact", formData);
//       toast.success(res.data.message || "Pest service request submitted successfully!", {
//         id: loaderToast,
//         duration: 4000,
//         icon: "🛡️",
//         style: {
//           background: colors.navy,
//           color: colors.white,
//           border: `1px solid ${colors.teal}55`,
//           borderRadius: "16px",
//         },
//       });

//       setFormData({ name: "", email: "", phone: "", postcode: "", service: "", message: "" });
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Something went wrong. Please try again.", {
//         id: loaderToast,
//         duration: 4000,
//         style: { background: "#7f1d1d", color: colors.white, borderRadius: "16px" },
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="bg-[#071827] text-white min-h-screen font-sans selection:bg-[#009494] selection:text-white overflow-x-hidden">
//       <Toaster position="top-right" reverseOrder={false} />

//       {/* HERO SECTION WITH DYNAMIC RESPONSIVE PEST BACKGROUND IMAGE */}
//       <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 border-b border-[#009494]/10 bg-[#0F2133]">
        
//         {/* Dynamic Background Pest Image - Fixed Scaling for Non-Cropping */}
//         <div 
//           className="absolute inset-0 bg-right bg-contain bg-no-repeat opacity-[0.35] pointer-events-none mix-blend-luminosity"
//           style={{ backgroundImage: `url("/images/about/contact.webp")` }}
//         />

//         {/* Linear Gradient Overlay to fade the image perfectly into your background theme */}
//         <div className="absolute inset-0 bg-gradient-to-r from-[#0F2133] via-[#0F2133]/60 to-transparent pointer-events-none" />
        
//         {/* Dot matrix layer for modern grid aesthetic */}
//         <div className="absolute inset-0 bg-[radial-gradient(#009494_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.05] pointer-events-none" />
        
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
//           <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
//             {/* Left Column: Contextual Typography */}
//             <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="lg:col-span-7 space-y-6 text-left">
//               <motion.div variants={fUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#009494]/10 border border-[#009494]/30 backdrop-blur-sm">
//                 <span className="w-2 h-2 rounded-full bg-[#DFA119] animate-pulse" />
//                 <span className="text-xs uppercase tracking-widest text-[#DFA119] font-bold">Premium Pest Defense</span>
//               </motion.div>
              
//               <motion.h1 variants={fUp} className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.1]">
//                 Take Back Your Space With <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009494] to-[#DFA119]">SafeSphere</span>
//               </motion.h1>
              
//               <motion.p variants={fUp} className="text-gray-400 text-base sm:text-lg font-medium max-w-xl leading-relaxed">
//                 Fast response pest control treatments across Morden, Sutton, and neighboring zones. Fill out our streamlined portal for guaranteed specialist intervention.
//               </motion.p>

//               <motion.div variants={fUp} className="pt-4 grid grid-cols-2 gap-4 max-w-md">
//                 <div className="flex items-center gap-3">
//                   <div className="text-[#009494] text-xl">✓</div>
//                   <p className="text-sm text-gray-300 font-semibold">Same Day Service Available</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <div className="text-[#009494] text-xl">✓</div>
//                   <p className="text-sm text-gray-300 font-semibold">Pet & Child Safe Methods</p>
//                 </div>
//               </motion.div>
//             </motion.div>

//             {/* Right Column: Floating Feature Card - Shifted down with mt-10 lg:mt-16 */}
//             <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-5 relative mt-10 lg:mt-16">
//               <div className="absolute  inset-0 bg-gradient-to-tr from-[#009494]/20 to-[#DFA119]/10 rounded-[2.5rem] blur-2xl transform scale-95 opacity-60" />
//               <div className="relative  bg-[#0F2133]/90 border border-[#009494]/20 backdrop-blur-md p-8 rounded-[2.5rem] shadow-2xl">
//                 <div className="h-12  w-12 rounded-2xl bg-[#071827] border border-[#009494]/30 flex items-center justify-center mb-6 text-2xl">🛡️</div>
//                 <h3 className="text-xl font-black mb-2">Need Urgent Pest</h3>
//                 <p className="text-sm text-gray-400 leading-relaxed mb-4">Our direct hotlines are active. Speak directly with a local specialist to lock in a slot immediately.</p>
//                 <a href="tel:07448101275" className="inline-flex items-center justify-center w-full py-4 rounded-xl bg-gradient-to-r from-[#009494] to-[#007a7a] hover:from-[#DFA119] hover:to-[#bc840d] font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#009494]/10">
//                   Call Now: 07448 101275
//                 </a>
//               </div>
//             </motion.div>

//           </div>
//         </div>
//       </section>

//       {/* CORE WORKSPACE SECTION (FORM + BENTO INFO) */}
//       <section className="py-20 bg-[#071827]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6">
//           <div className="grid lg:grid-cols-12 gap-12 items-start">
            
//             {/* STREAMLINED MODERN FORM CONTAINER (7 Columns) */}
//             <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="lg:col-span-7 bg-[#0F2133]/40 border border-[#009494]/20 rounded-[2.5rem] p-6 sm:p-12 backdrop-blur-sm relative">
//               <div className="mb-8">
//                 <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Launch Service Request</h2>
//                 <p className="text-sm text-gray-400 mt-1">Please provide accurate details to generate an instant response framework.</p>
//               </div>

//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid sm:grid-cols-2 gap-6">
//                   {[
//                     { label: "Your Full Name", name: "name", type: "text", placeholder: "John Doe" },
//                     { label: "Email Address", name: "email", type: "email", placeholder: "john@example.com" },
//                     { label: "Phone No", name: "phone", type: "tel", placeholder: "07448 101275" },
//                     { label: "Postcode", name: "postcode", type: "text", placeholder: "e.g. SM4" },
//                   ].map((field) => (
//                     <div key={field.name} className="relative group">
//                       <label className="block text-xs font-bold tracking-wider text-gray-400 uppercase mb-2 group-focus-within:text-[#009494] transition-colors">
//                         {field.label} <span className="text-[#DFA119]">*</span>
//                       </label>
//                       <input
//                         type={field.type}
//                         name={field.name}
//                         value={formData[field.name]}
//                         onChange={handleChange}
//                         placeholder={field.placeholder}
//                         required
//                         className="w-full bg-[#071827]/80 border border-[#009494]/20 focus:border-[#DFA119] rounded-xl px-4 py-3.5 outline-none transition-all text-white placeholder:text-gray-600 text-sm focus:ring-1 focus:ring-[#DFA119]/50"
//                       />
//                     </div>
//                   ))}
//                 </div>

//                 <div className="relative">
//                   <label className="block text-xs font-bold tracking-wider text-gray-400 uppercase mb-2">Required Pest Service</label>
//                   <div className="relative">
//                     <select
//                       name="service"
//                       value={formData.service}
//                       onChange={handleChange}
//                       className="w-full bg-[#071827]/80 border border-[#009494]/20 focus:border-[#DFA119] rounded-xl pl-4 pr-12 py-3.5 outline-none transition-all text-white appearance-none cursor-pointer text-sm"
//                     >
//                       <option value="" className="text-gray-800 bg-white">Select a specific sector...</option>
//                       {services.map((srv, idx) => (
//                         <option key={idx} value={srv} className="text-gray-800 bg-white">{srv}</option>
//                       ))}
//                     </select>
//                     <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-xs">▼</div>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold tracking-wider text-gray-400 uppercase mb-2">Situation Description <span className="text-[#DFA119]">*</span></label>
//                   <textarea
//                     name="message"
//                     rows="4"
//                     value={formData.message}
//                     onChange={handleChange}
//                     placeholder="Provide details of entry points, visibility signs or pest behaviors..."
//                     required
//                     className="w-full bg-[#071827]/80 border border-[#009494]/20 focus:border-[#DFA119] rounded-xl px-4 py-3.5 outline-none transition-all text-white placeholder:text-gray-600 text-sm resize-none focus:ring-1 focus:ring-[#DFA119]/50"
//                   />
//                 </div>

//                 <motion.button
//                   type="submit"
//                   disabled={loading}
//                   whileHover={{ y: -2 }}
//                   whileTap={{ scale: 0.98 }}
//                   className="w-full py-4 bg-gradient-to-r from-[#009494] to-[#DFA119] text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all disabled:opacity-50 shadow-lg shadow-black/40"
//                 >
//                   {loading ? "Processing Encryption..." : "Confirm Booking Request"}
//                 </motion.button>
//               </form>
//             </motion.div>

//             {/* HIGH-END BENTO GRID SYSTEM (5 Columns) */}
//             <div className="lg:col-span-5 space-y-6">
              
//               {/* Bento Box 1: Core Coverage */}
//               <div className="bg-gradient-to-br from-[#0F2133] to-[#071827] border border-[#009494]/20 p-8 rounded-[2rem] relative overflow-hidden group">
//                 <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#DFA119]/5 rounded-full blur-xl pointer-events-none" />
//                 <h4 className="text-xs font-black uppercase tracking-widest text-[#DFA119] mb-2">Operational Hub</h4>
//                 <h3 className="text-xl font-black mb-3">Our Morden Coverage</h3>
//                 <p className="text-sm text-gray-400 leading-relaxed">
//                   Engineered to support residential spaces and heavy industrial architectures with rapid local asset deployment. Honest evaluations without surprise margins.
//                 </p>
//               </div>

//               {/* Bento Box 2: Google Ecosystem integration */}
//               <div className="bg-[#0F2133]/60 border border-[#009494]/20 p-6 rounded-[2rem] flex flex-col sm:flex-row gap-5 items-center">
//                 <div className="w-12 h-12 shrink-0 rounded-xl bg-[#071827] border border-[#009494]/30 flex items-center justify-center">
//                   <svg className="w-6 h-6" viewBox="0 0 24 24">
//                     <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
//                     <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
//                     <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
//                     <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
//                   </svg>
//                 </div>
//                 <div className="flex-1 text-left space-y-1">
//                   <div className="flex items-center gap-2">
//                     <span className="text-[10px] bg-[#009494]/20 border border-[#009494]/40 text-[#009494] px-2 py-0.5 rounded font-black tracking-wider uppercase">Verified Listing</span>
//                     <span className="text-[#DFA119] text-xs">★★★★★</span>
//                   </div>
//                   <h4 className="text-base font-bold text-white">SafeSphere Google Profile</h4>
//                   <a href="https://maps.app.goo.gl/w5rtHeVWbQhXZ8mL9?g_st=ic" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-[#DFA119] hover:underline inline-flex items-center gap-1">
//                     Explore Profile <span>→</span>
//                   </a>
//                 </div>
//               </div>

//               {/* Bento Box 3: Embedded Minimalist Map */}
//               <div className="rounded-[2rem] overflow-hidden border border-[#009494]/20 h-[240px] relative group">
//                 <iframe
//                   title="SafeSphere Services Location Morden"
//                   src="https://www.google.com/maps?q=Morden%2C%20London%2C%20UK&output=embed"
//                   className="w-full h-full border-0 filter grayscale invert-[90%] contrast-[130%] group-hover:grayscale-0 group-hover:invert-0 transition-all duration-500"
//                   loading="lazy"
//                   allowFullScreen
//                   referrerPolicy="no-referrer-when-downgrade"
//                 />
//               </div>

//             </div>
//           </div>

//           {/* DYNAMIC FOOTPRINT BAR */}
//           <div className="mt-16 grid sm:grid-cols-3 gap-4">
//             {[
//               { label: "Local Station", val: "Morden, UK", icon: "📍" },
//               { label: "Email Support", val: "info@pestcontrolmorden.uk", icon: "✉️", link: "mailto:info@pestcontrolmorden.uk" },
//               { label: "Direct Helpline", val: "07448 101275", icon: "📞", link: "tel:07448101275" },
//             ].map((node, i) => (
//               <div key={i} className="flex items-center gap-4 bg-[#0F2133]/30 border border-[#009494]/10 rounded-2xl p-5 hover:border-[#009494]/40 transition-colors">
//                 <div className="text-xl">{node.icon}</div>
//                 <div className="text-left">
//                   <p className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">{node.label}</p>
//                   {node.link ? (
//                     <a href={node.link} className="text-sm font-bold text-gray-300 hover:text-[#DFA119] transition-colors">{node.val}</a>
//                   ) : (
//                     <p className="text-sm font-bold text-gray-300">{node.val}</p>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* STRIPPED MODERN FAQ SYSTEM */}
//       <section className="py-24 bg-[#0F2133]/30 border-t border-[#009494]/10 relative">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
//           <div className="text-center max-w-2xl mx-auto mb-16">
//             <span className="text-xs text-[#DFA119] font-black uppercase tracking-[0.2em]">Faq Interface</span>
//             <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-2">Frequently Answered Frameworks</h2>
//           </div>

//           <div className="space-y-3">
//             {faqs.map((faq, idx) => {
//               const isOpen = activeFaq === idx;
//               return (
//                 <div
//                   key={idx}
//                   className={`border transition-all duration-300 rounded-2xl overflow-hidden ${
//                     isOpen ? "bg-[#0F2133] border-[#009494]/50 shadow-xl" : "bg-[#071827]/40 border-[#009494]/10 hover:border-[#009494]/30"
//                   }`}
//                 >
//                   <button
//                     onClick={() => toggleFaq(idx)}
//                     className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left outline-none"
//                   >
//                     <span className="font-bold text-sm sm:text-base text-white tracking-tight">{faq.question}</span>
//                     <span className={`text-xl font-light transform transition-transform duration-300 ${isOpen ? "rotate-45 text-[#DFA119]" : "text-[#009494]"}`}>
//                       ＋
//                     </span>
//                   </button>

//                   <AnimatePresence initial={false}>
//                     {isOpen && (
//                       <motion.div
//                         initial={{ height: 0, opacity: 0 }}
//                         animate={{ height: "auto", opacity: 1 }}
//                         exit={{ height: 0, opacity: 0 }}
//                         transition={{ duration: 0.2, ease: "linear" }}
//                       >
//                         <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-[#009494]/10 pt-3">
//                           {faq.answer}
//                         </div>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Contact;













import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

// Updated colors to sync perfectly with the About page branding
const colors = {
  bgMain: "#131E29",
  bgCard: "#182533",
  orange: "#EE6002",
  white: "#FFFFFF",
};

const fUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    postcode: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const services = [
    "Ants Control", "Bed Bugs Control", "Carpet Moth Control Treatment",
    "Carpet Beetle Treatment", "Cockroach Control Service", "Rats & Mice Control",
    "Flea Control", "Wasps Nest Control", "Bumble Bee Control",
    "Squirrel Control", "Hygiene and Proofing Services", "Birds Control Services",
    "Pigeons Control Services"
  ];

  const faqs = [
    {
      question: "How quickly can you treat a pest problem in Soho?",
      answer: "We offer fast local response times across Soho and central London. In most urgent cases, we aim to get a specialist to your property on the same day",
    },
    {
      question: "Are your pest control treatments safe for pets and children?",
      answer: "Yes, safety is our top priority. We use targeted application methods and our technician will advise you if any area needs to be avoided for a short period.",
    },
    {
      question: "Do you offer proofing to stop rodents from returning?",
      answer: "Yes. We inspect entry routes and can provide proofing such as sealing gaps, mesh installations, and blocking pipes to reduce the chance of return.",
    },
    {
      question: "Will I need more than one visit?",
      answer: "It depends on the pest type. Some issues can be treated in one visit, while rodents and bed bugs often need a structured 2 to 3 visit program.",
    },
    {
      question: "Do you provide commercial pest control?",
      answer: "Yes, we work with both domestic and commercial customers, offering discreet treatments and maintenance plans for business properties.",
    },
  ];

  const toggleFaq = (index) => setActiveFaq(activeFaq === index ? null : index);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const loaderToast = toast.loading("Sending your request securely...", {
      style: {
        background: colors.bgCard,
        color: colors.white,
        borderRadius: "14px",
        border: `1px solid ${colors.orange}33`,
      },
    });

    try {
      const res = await axios.post("https://ironforce-backend.vercel.app/api/contact", formData);
      toast.success(res.data.message || "Pest service request submitted successfully!", {
        id: loaderToast,
        duration: 4000,
        icon: "🛡️",
        style: {
          background: colors.bgCard,
          color: colors.white,
          border: `1px solid ${colors.orange}55`,
          borderRadius: "16px",
        },
      });

      setFormData({ name: "", email: "", phone: "", postcode: "", service: "", message: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong. Please try again.", {
        id: loaderToast,
        duration: 4000,
        style: { background: "#7f1d1d", color: colors.white, borderRadius: "16px" },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-[#131E29] text-white min-h-screen font-sans antialiased selection:bg-[#EE6002] selection:text-white overflow-x-hidden">
      <Toaster position="top-right" reverseOrder={false} />

      {/* MAIN TWO-COLUMN CONTACT WORKSPACE */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 bg-[#131E29]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* LEFT COLUMN: Clean Typography & Content Frame */}
            <motion.div 
              initial="hidden" 
              animate="visible" 
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }} 
              className="lg:col-span-5 space-y-8 text-left pt-4"
            >
              <div className="space-y-4">
                <motion.h1 variants={fUp} className="text-5xl sm:text-7xl font-black tracking-tight text-white uppercase select-none">
                  Contact
                </motion.h1>
                <motion.div variants={fUp} className="w-16 h-[3px] bg-[#EE6002]" />
              </div>
              
              <motion.h2 variants={fUp} className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-gray-100 leading-tight">
                Feel free to contact us for any questions and doubts
              </motion.h2>
              
              <div className="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                <motion.p variants={fUp}>
                  Fast response pest control treatments across Soho, West End, and neighboring zones. Fill out our streamlined portal for guaranteed specialist intervention.
                </motion.p>
                <motion.p variants={fUp}>
                  We handle residential spaces and commercial architectures with rapid local asset deployment. Honest evaluations without surprise margins or hidden costs.
                </motion.p>
              </div>

              <motion.div variants={fUp} className="pt-4 space-y-2">
                <p className="text-xs font-black uppercase tracking-widest text-[#EE6002]">// Keep In Touch</p>
                <p className="text-sm font-medium text-gray-300">Need urgent help? Call our dispatch office directly.</p>
              </motion.div>
            </motion.div>

            {/* RIGHT COLUMN: Streamlined Broad Input Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.5, delay: 0.2 }} 
              className="lg:col-span-7 w-full"
            >
              <form onSubmit={handleSubmit} className="space-y-6 w-full">
                
                {/* Text fields grid */}
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { label: "Your Full Name", name: "name", type: "text", placeholder: "Full name" },
                    { label: "Email Address", name: "email", type: "email", placeholder: "Email address" },
                    { label: "Phone No", name: "phone", type: "tel", placeholder: "Phone number" },
                    { label: "Postcode", name: "postcode", type: "text", placeholder: "e.g. W1D" },
                  ].map((field) => (
                    <div key={field.name} className="relative w-full">
                      <label className="block text-xs font-bold text-gray-400 mb-2 tracking-wide uppercase">
                        {field.label} <span className="text-[#EE6002]">*</span>
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required
                        className="w-full bg-[#182533] border border-white/5 focus:border-[#EE6002] rounded-none px-4 py-4 outline-none transition-all text-white placeholder:text-gray-500 text-sm focus:ring-1 focus:ring-[#EE6002]/30"
                      />
                    </div>
                  ))}
                </div>

                {/* Dropdown service selector */}
                <div className="relative w-full">
                  <label className="block text-xs font-bold text-gray-400 mb-2 tracking-wide uppercase">
                    Required Pest Service <span className="text-[#EE6002]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#182533] border border-white/5 focus:border-[#EE6002] rounded-none pl-4 pr-12 py-4 outline-none transition-all text-white appearance-none cursor-pointer text-sm"
                    >
                      <option value="" className="text-gray-400 bg-[#182533]">Select a specific service...</option>
                      {services.map((srv, idx) => (
                        <option key={idx} value={srv} className="text-white bg-[#182533]">{srv}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
                  </div>
                </div>

                {/* Textarea description input */}
                <div className="w-full">
                  <label className="block text-xs font-bold text-gray-400 mb-2 tracking-wide uppercase">
                    Situation Description <span className="text-[#EE6002]">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here.."
                    required
                    className="w-full bg-[#182533] border border-white/5 focus:border-[#EE6002] rounded-none px-4 py-4 outline-none transition-all text-white placeholder:text-gray-500 text-sm resize-none focus:ring-1 focus:ring-[#EE6002]/30"
                  />
                </div>

                {/* Action Button - Replaced Teal with Iron Force Corporate Orange */}
                <div className="pt-2 text-left">
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-8 py-4 bg-transparent border-2 border-[#EE6002] text-white hover:bg-[#EE6002] rounded-none font-bold text-xs uppercase tracking-widest transition-all duration-300 disabled:opacity-50"
                  >
                    {loading ? "Processing..." : "Book Your Inspection"}
                  </button>
                </div>
              </form>
            </motion.div>

          </div>

          {/* GOOGLE BUSINESS PROFILE INTEGRATION SECTION */}
          <div className="mt-28 max-w-3xl mx-auto border-t border-white/5 pt-16 text-center space-y-8">
            <div className="inline-flex flex-col items-center justify-center p-6 bg-[#182533]/50 border border-white/5 rounded-2xl w-full sm:flex-row gap-6 text-left">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-[#131E29] border border-white/10 flex items-center justify-center">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </div>
              <div className="flex-1 space-y-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-[10px] bg-[#EE6002]/10 border border-[#EE6002]/30 text-[#EE6002] px-2 py-0.5 rounded font-black tracking-wider uppercase">Verified Listing</span>
                  <span className="text-[#EE6002] text-xs">★★★★★</span>
                </div>
                <h4 className="text-base font-bold text-white">IronForce Services Google Profile</h4>
                <a href="https://maps.app.goo.gl/DUf2JQpZu2PNZ4EC6?g_st=ic" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-[#EE6002] hover:underline inline-flex items-center gap-1 justify-center sm:justify-start">
                  Explore Profile <span>→</span>
                </a>
              </div>
            </div>

            {/* Embedded Location Map with updated styling */}
            <div className="rounded-2xl overflow-hidden border border-white/5 h-[260px] relative w-full shadow-xl">
              <iframe
                title="SafeSphere Services Location Soho"
                src="https://www.google.com/maps?q=Soho%2C%20London%2C%20UK&output=embed"
                className="w-full h-full border-0 filter grayscale invert-[90%] contrast-[130%] hover:grayscale-0 hover:invert-0 transition-all duration-500"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
      </section>

      {/* QUICK FOOTPRINT FOOTER INFORMATION BAR */}
      <section className="bg-[#182533]/40 border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-3 gap-6">
          {[
            { label: "Local Hub", val: "Soho, London, UK", icon: "📍" },
            { label: "Email Support", val: "info@pestcontrolsoho.uk", icon: "✉️", link: "mailto:info@pestcontrolsoho.uk" },
            { label: "Direct Helpline", val: "07405 613595", icon: "📞", link: "tel:07405 613595" },
          ].map((node, i) => (
            <div key={i} className="flex items-center gap-4 bg-[#182533]/30 border border-white/5 rounded-xl p-4 hover:border-[#EE6002]/30 transition-colors">
              <div className="text-xl">{node.icon}</div>
              <div className="text-left">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{node.label}</p>
                {node.link ? (
                  <a href={node.link} className="text-sm font-bold text-gray-300 hover:text-[#EE6002] transition-colors">{node.val}</a>
                ) : (
                  <p className="text-sm font-bold text-gray-300">{node.val}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STRIPPED MODERN FAQ SYSTEM */}
      <section className="py-24 bg-[#131E29] border-t border-white/5 relative">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs text-[#EE6002] font-black uppercase tracking-[0.2em]">// Faq Interface</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white mt-2">Frequently Answered Frameworks</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className={`border transition-all duration-300 rounded-2xl overflow-hidden ${
                    isOpen ? "bg-[#182533] border-[#EE6002]/30 shadow-xl" : "bg-[#131E29]/40 border-white/5 hover:border-[#EE6002]/20"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left outline-none"
                  >
                    <span className="font-bold text-sm sm:text-base text-white tracking-tight">{faq.question}</span>
                    <span className={`text-xl font-light transform transition-transform duration-300 ${isOpen ? "rotate-45 text-[#EE6002]" : "text-gray-400"}`}>
                      ＋
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "linear" }}
                      >
                        <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-3">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;