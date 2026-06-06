// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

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

// // Stagger container animation for smooth entrance elements
// const staggerContainer = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.15 } },
// };

// const fadeUp = {
//   hidden: { opacity: 0, y: 30 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
// };

// export default function IronServices() {
//   const navigate = useNavigate();

//   return (
//     <section className="bg-white py-16 sm:py-24 text-[#131E29]">
//       <div className="max-w-7xl mx-auto px-6 md:px-12">
        
//         {/* Section Header: Aliquam Flat Template Aesthetic Layout */}
//         <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
//           <span className="text-[#EE6002] text-xs font-black uppercase tracking-[0.25em] block mb-3">
//             Ironforce Services
//           </span>
//           <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#131E29] uppercase">
//             Our Services
//           </h2>
//           <div className="w-16 h-1 bg-[#EE6002] mx-auto mt-4 mb-6" />
//           <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto font-medium leading-relaxed">
//             Select a targeted pest control treatment to permanently clear active infestations from your property infrastructure.
//           </p>
//         </div>

//         {/* Services Structural Grid Layout (Matching Clean Container Proportions) */}
//         <motion.div 
//           variants={staggerContainer}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.15 }}
//           className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
//         >
//           {homeServices.map((service) => (
//             <motion.div
//               key={service.id}
//               variants={fadeUp}
//               whileHover={{ y: -6 }}
//               onClick={() => navigate("/contact-us")}
//               className="group bg-[#131E29] rounded-none border border-transparent shadow-xl shadow-black/5 hover:shadow-black/10 transition-all duration-300 cursor-pointer flex flex-col h-full overflow-hidden"
//             >
              
//               {/* Top/Visual: Clean Fixed Image Frame Container */}
//               <div className="h-56 sm:h-64 w-full overflow-hidden relative bg-gray-900 shrink-0">
//                 <img
//                   src={service.image}
//                   alt={service.title}
//                   className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
//                   loading="lazy"
//                 />
//                 {/* Subtle dark overlay matching template presentation depth */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-[#131E29]/30 to-transparent" />
//               </div>

//               {/* Bottom/Content: Balanced Editorial Typography Typography Wrapper */}
//               <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow text-left">
//                 <div className="space-y-3">
//                   <h3 className="text-xl font-black text-white group-hover:text-[#EE6002] transition-colors duration-200 uppercase tracking-wide">
//                     {service.title}
//                   </h3>
//                   <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-medium">
//                     {service.details}
//                   </p>
//                 </div>

//                 {/* Explicit Clean Action Text Trigger */}
//                 <div className="pt-6 mt-auto flex items-center gap-2 text-xs font-black text-[#EE6002] uppercase tracking-widest border-t border-white/5 group-hover:gap-4 transition-all duration-300">
//                   <span>Book Treatment</span>
//                   <span className="text-sm">→</span>
//                 </div>
//               </div>

//             </motion.div>
//           ))}
//         </motion.div>

//       </div>
//     </section>
//   );
// }










import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const homeServices = [
  {
    id: 1,
    title: "Ants Eradication",
    image: "/images/ants.webp",
    details:
      "Targeted pest control treatment to clear out active ant colonies and block entry points to stop them from coming back.",
  },
  {
    id: 2,
    title: "Bed Bugs Treatment",
    image: "/images/bedbugs.webp",
    details:
      "Complete deep-clean treatments for mattresses, fabrics, and furniture frames using highly safe and practical local methods.",
  },
  {
    id: 3,
    title: "Carpet Moth Removal",
    image: "/images/moth.webp",
    details:
      "Specialist removal solutions to fully protect your premium carpets, clothing, and interior rugs from severe fiber damage.",
  },
];

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function IronServices() {
  const navigate = useNavigate();

  return (
    <section className="bg-[#131E29] py-16 sm:py-24 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="text-[#EE6002] text-xs font-black uppercase tracking-[0.25em] block mb-3">
            Ironforce Services
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Our Services
          </h2>
          <div className="w-16 h-1 bg-[#EE6002] mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto font-medium leading-relaxed">
            Select a targeted pest control treatment to permanently clear active infestations from your property infrastructure.
          </p>
        </div>

        {/* Services Structural Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
        >
          {homeServices.map((service) => (
            <motion.div
              key={service.id}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              onClick={() => navigate("/contact-us")}
              className="group bg-[#1A2633] rounded-none border border-white/5 shadow-2xl shadow-black/20 hover:shadow-black/40 transition-all duration-300 cursor-pointer flex flex-col h-full overflow-hidden"
            >
              
              {/* Top/Visual Container */}
              <div className="h-56 sm:h-64 w-full overflow-hidden relative bg-gray-900 shrink-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A2633] via-transparent to-transparent opacity-80" />
              </div>

              {/* Bottom/Content */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow text-left">
                <div className="space-y-3">
                  <h3 className="text-xl font-black text-white group-hover:text-[#EE6002] transition-colors duration-200 uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-medium">
                    {service.details}
                  </p>
                </div>

                {/* Action Trigger Link Line */}
                <div className="pt-6 mt-auto flex items-center gap-2 text-xs font-black text-[#EE6002] uppercase tracking-widest border-t border-white/10 group-hover:gap-4 transition-all duration-300">
                  <span>Book Treatment</span>
                  <span className="text-sm">→</span>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* --- Global Call to Action Button Layout --- */}
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mt-12 sm:mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: "#ff6f0b" }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate("/services")}
            className="inline-flex items-center gap-3 bg-[#EE6002] text-white font-black text-xs sm:text-sm uppercase tracking-widest px-8 sm:px-10 py-4 rounded-lg shadow-xl shadow-[#EE6002]/10 hover:shadow-[#EE6002]/20 transition-all duration-200 cursor-pointer"
          >
            <span>View All Services</span>
            <span className="text-base">➔</span>
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}