// import React, { useState } from "react";
// import axios from "axios";
// import { motion } from "framer-motion";
// import toast, { Toaster } from "react-hot-toast";

// const brandColors = {
//   navy: "#131E29",
//   orange: "#EE6002",
//   white: "#FFFFFF",
// };

// const fadeUp = {
//   hidden: { opacity: 0, y: 25 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
// };

// const staggerContainer = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.1 } },
// };

// export default function IronCallback() {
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
//         success: { style: { background: brandColors.navy, color: brandColors.white } },
//         error: { style: { background: brandColors.orange, color: brandColors.white } },
//       }
//     );
//   };

//   return (
//     <section className="bg-[#131E29] py-20 sm:py-28 text-white relative overflow-hidden border-t border-white/5">
//       {/* React Hot Toast Wrapper Container */}
//       <Toaster position="top-right" reverseOrder={false} />

//       <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
//         {/* Exact Layout Grid Structure from image_99833c.png */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
//           {/* LEFT SIDE: Info and Descriptive Blocks */}
//           <motion.div 
//             initial="hidden"
//             whileInView="show"
//             viewport={{ once: true, amount: 0.2 }}
//             variants={staggerContainer}
//             className="lg:col-span-6 space-y-6 text-left"
//           >
//             <motion.div variants={fadeUp}>
//               <span className="text-[#EE6002] text-xs font-black uppercase tracking-[0.25em] block mb-3">
//                 Direct Communication
//               </span>
//               <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white uppercase leading-none">
//                 Request Info
//               </h2>
//             </motion.div>

//             <motion.p variants={fadeUp} className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium">
//               Provide your operational destination details below to synchronize an immediate response framework. Ironforce structural units clear your setup parameters without premium complications.
//             </motion.p>

//             {/* Flat Minimal Bullet Features from image_99833c.png */}
//             <motion.ul variants={fadeUp} className="space-y-3 pt-4 border-t border-white/10 text-xs sm:text-sm font-bold text-gray-400">
//               <li className="flex items-center gap-3">
//                 <span className="text-[#EE6002]">✦</span> Direct dispatch scheduling within the local area
//               </li>
//               <li className="flex items-center gap-3">
//                 <span className="text-[#EE6002]">✦</span> Transparent treatment frameworks without extra steps
//               </li>
//               <li className="flex items-center gap-3">
//                 <span className="text-[#EE6002]">✦</span> Complete structural isolation diagnostics
//               </li>
//             </motion.ul>
//           </motion.div>

//           {/* RIGHT SIDE: Clean Premium Form Layout */}
//           <motion.div 
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="lg:col-span-6 w-full"
//           >
//             <form onSubmit={handleSubmit} className="space-y-6 text-left">
              
//               {/* Field 1: Name */}
//               <div className="space-y-2">
//                 <label className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider">
//                   Name <span className="text-[#EE6002]">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="Full name"
//                   required
//                   className="w-full bg-[#1A2633] border border-white/10 rounded-none px-4 py-3.5 text-sm outline-none focus:border-[#EE6002] text-white placeholder:text-gray-500 font-medium transition-colors"
//                 />
//               </div>

//               {/* Field 2: Postcode */}
//               <div className="space-y-2">
//                 <label className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider">
//                   Postcode <span className="text-[#EE6002]">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="postcode"
//                   value={formData.postcode}
//                   onChange={handleChange}
//                   placeholder="e.g. SM4, CR0"
//                   required
//                   className="w-full bg-[#1A2633] border border-white/10 rounded-none px-4 py-3.5 text-sm outline-none focus:border-[#EE6002] text-white placeholder:text-gray-500 font-medium transition-colors"
//                 />
//               </div>

//               {/* Field 3: Phone */}
//               <div className="space-y-2">
//                 <label className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider">
//                   Phone <span className="text-[#EE6002]">*</span>
//                 </label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="Contact number"
//                   required
//                   className={`w-full bg-[#1A2633] border rounded-none px-4 py-3.5 text-sm outline-none text-white placeholder:text-gray-500 font-medium transition-colors ${
//                     phoneError ? "border-red-500" : "border-white/10 focus:border-[#EE6002]"
//                   }`}
//                 />
//                 {phoneError && (
//                   <p className="text-red-400 text-xs font-bold mt-1">⚠️ {phoneError}</p>
//                 )}
//               </div>

//               {/* Submit Trigger: Exact Minimalist Wireframe Button Style from image_99833c.png */}
//               <div className="pt-4">
//                 <motion.button
//                   whileHover={{ scale: 1.02, backgroundColor: "#EE6002", color: "#FFFFFF" }}
//                   whileTap={{ scale: 0.98 }}
//                   type="submit"
//                   disabled={loading}
//                   className="inline-block bg-transparent text-[#EE6002] border-2 border-[#EE6002] px-8 py-3.5 text-xs font-black uppercase tracking-widest transition-all duration-200 cursor-pointer disabled:opacity-50"
//                 >
//                   {loading ? "SENDING..." : "SEND ME QUOTE"}
//                 </motion.button>
//               </div>

//             </form>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }





import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

const brandColors = {
  navy: "#131E29",
  orange: "#EE6002",
  white: "#FFFFFF",
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function IronCallback() {
  const [formData, setFormData] = useState({
    name: "",
    postcode: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === "phone") setPhoneError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.phone.trim()) {
      setPhoneError("Phone number is missing");
      return;
    }

    setLoading(true);

    toast.promise(
      axios.post("https://ironforce-backend.vercel.app/api/callback", formData),
      {
        loading: "Processing callback sync...",
        success: () => {
          setFormData({ name: "", postcode: "", phone: "" });
          setLoading(false);
          return "Callback request sent successfully! 📞";
        },
        error: (error) => {
          setLoading(false);
          return error.response?.data?.message || "Connection error. Retry.";
        },
      },
      {
        style: { fontFamily: "sans-serif", fontSize: "13px" },
        success: { style: { background: brandColors.navy, color: brandColors.white } },
        error: { style: { background: brandColors.orange, color: brandColors.white } },
      }
    );
  };

  return (
    <section className="bg-[#131E29] py-20 sm:py-28 text-white relative overflow-hidden border-t border-white/5">
      {/* React Hot Toast Wrapper Container */}
      <Toaster position="top-right" reverseOrder={false} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Split Layout Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* LEFT SIDE: Pest Control Info Blocks */}
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <motion.div variants={fadeUp}>
              <span className="text-[#EE6002] text-xs font-black uppercase tracking-[0.25em] block mb-3">
                Fast & Reliable Response
              </span>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white uppercase leading-none">
                Request a Callback
              </h2>
            </motion.div>

            <motion.p variants={fadeUp} className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium">
              Don't let pests compromise your property. Leave your details below, and our local expert team will call you back immediately to discuss your situation and arrange a rapid, professional pest control treatment.
            </motion.p>

            {/* Straightforward Pest Control Features */}
            <motion.ul variants={fadeUp} className="space-y-3 pt-4 border-t border-white/10 text-xs sm:text-sm font-bold text-gray-400">
              <li className="flex items-center gap-3">
                <span className="text-[#EE6002]">✦</span> Same-day emergency pest control visits available
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#EE6002]">✦</span> Certified local technicians near your area
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#EE6002]">✦</span> Safe, clean, and complete eradication treatments
              </li>
            </motion.ul>
          </motion.div>

          {/* RIGHT SIDE: Clean Form Layout */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 w-full"
          >
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              
              {/* Field 1: Name */}
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                  Name <span className="text-[#EE6002]">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="w-full bg-[#1A2633] border border-white/10 rounded-none px-4 py-3.5 text-sm outline-none focus:border-[#EE6002] text-white placeholder:text-gray-500 font-medium transition-colors"
                />
              </div>

              {/* Field 2: Postcode */}
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                  Postcode <span className="text-[#EE6002]">*</span>
                </label>
                <input
                  type="text"
                  name="postcode"
                  value={formData.postcode}
                  onChange={handleChange}
                  placeholder="e.g. SW1A, CR0"
                  required
                  className="w-full bg-[#1A2633] border border-white/10 rounded-none px-4 py-3.5 text-sm outline-none focus:border-[#EE6002] text-white placeholder:text-gray-500 font-medium transition-colors"
                />
              </div>

              {/* Field 3: Phone */}
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                  Phone Number <span className="text-[#EE6002]">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Best number to reach you"
                  required
                  className={`w-full bg-[#1A2633] border rounded-none px-4 py-3.5 text-sm outline-none text-white placeholder:text-gray-500 font-medium transition-colors ${
                    phoneError ? "border-red-500" : "border-white/10 focus:border-[#EE6002]"
                  }`}
                />
                {phoneError && (
                  <p className="text-red-400 text-xs font-bold mt-1">⚠️ {phoneError}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: "#EE6002", color: "#FFFFFF" }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="inline-block bg-transparent text-[#EE6002] border-2 border-[#EE6002] px-8 py-3.5 text-xs font-black uppercase tracking-widest transition-all duration-200 cursor-pointer disabled:opacity-50"
                >
                  {loading ? "SENDING..." : "BOOK CALLBACK"}
                </motion.button>
              </div>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}