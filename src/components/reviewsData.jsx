// import { motion } from "framer-motion";
// import { Star, Quote } from "lucide-react";

// const reviewsData = [
//   {
//     id: 1,
//     name: "Sarah Jenkins",
//     role: "Morden Resident",
//     image: "/images/reviews/user1.webp",
//     stars: 5,
//     text: "Absolutely fantastic service. Had a severe mouse infestation in our loft. The team arrived on short notice, mapped out structural entry lines, and locked down the perimeter. Highly recommended!",
//   },
//   {
//     id: 2,
//     name: "David K. Alom",
//     role: "Restaurant Owner, London",
//     image: "/images/reviews/user2.webp",
//     stars: 5,
//     text: "Very straightforward pricing structure. No hidden inspection fees or complex tracking traps. They treated our commercial kitchen area with safe parameters and total operational transparency.",
//   },
//   {
//     id: 3,
//     name: "Rebecca Foster",
//     role: "Property Manager",
//     image: "/images/reviews/user3.webp",
//     stars: 5,
//     text: "We manage multiple residential blocks near Morden. SafeSphere handles all our continuous contract blocks flawlessly. Efficient, clean, and direct structural barriers that actually work long term.",
//   },
//   {
//     id: 4,
//     name: "James McAvoy",
//     role: "Homeowner, Mitcham",
//     image: "/images/reviews/user4.webp",
//     stars: 5,
//     text: "Brilliant flea treatment control. We were struggling for weeks after moving into a new property. They performed a deep residual spray that cleared everything out in a single setup.",
//   },
//   {
//     id: 5,
//     name: "Amara Patel",
//     role: "Boutique Manager, London",
//     image: "/images/reviews/user5.webp",
//     stars: 5,
//     text: "Excellent communication throughout the structural site inspection. Honest professionals who don't force extra packages. Completely got rid of our cockroach issue within days.",
//   },

// {
//     id: 6,
//     name: "Oliver Bennett",
//     role: "Landlord, Croydon",
//     image: "/images/reviews/user6.webp",
//     stars: 5,
//     text: "Had a persistent rodent problem across two flat conversion layouts. SafeSphere sorted it completely with direct structural proofing and clear treatment steps. Top-tier reliability.",
//   },

// ];

// const staggerContainer = {
//   hidden: {},
//   show: {
//     transition: {
//       staggerChildren: 0.1,
//     },
//   },
// };

// const cardFadeUp = {
//   hidden: { opacity: 0, y: 30, scale: 0.96 },
//   show: {
//     opacity: 1,
//     y: 0,
//     scale: 1,
//     transition: { duration: 0.55, ease: "easeOut" },
//   },
// };

// const Reviews = () => {
//   return (
//     <section className="bg-[#071827] border-t border-[#009494]/20 py-16 md:py-24 relative overflow-hidden w-full">
//       {/* Background Matrix Gradients */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#009494]/5 rounded-full blur-[120px] pointer-events-none" />
//       <div className="absolute inset-0 bg-[radial-gradient(#009494_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
//         {/* Section Header Block */}
//         <div className="text-center max-w-xl mx-auto mb-12 md:mb-16 flex flex-col items-center justify-center">
//           <div className="inline-flex items-center gap-1.5 bg-[#0F2133] border border-[#009494]/30 px-2.5 py-1 rounded-md mb-3">
//             <span className="w-1.5 h-1.5 rounded-full bg-[#DFA119]" />
//             <span className="text-white text-[9px] font-black uppercase tracking-widest">
//               Verified Feedback
//             </span>
//           </div>
          
//           <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight uppercase leading-none">
//             What Our Clients <br />
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009494] to-[#DFA119]">
//               Say About Our Work
//             </span>
//           </h2>
//           <p className="text-gray-400 text-[11px] md:text-xs mt-3 leading-relaxed font-medium">
//             Read transparent operational reviews from local residential spaces and commercial business owners who trust our protective barriers.
//           </p>
//         </div>

//         {/* Optimized Grid for 5 Items */}
//         <motion.div 
//           variants={staggerContainer}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.1 }}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
//         >
//           {reviewsData.map((review) => (
//             <motion.div
//               key={review.id}
//               variants={cardFadeUp}
//               whileHover={{ y: -6, transition: { duration: 0.2 } }}
//               className="bg-[#0F2133]/40 hover:bg-[#0F2133]/80 border border-[#009494]/10 hover:border-[#009494]/30 p-5 md:p-6 rounded-[1.25rem] relative flex flex-col justify-between backdrop-blur-sm shadow-xl transition-all duration-300 group"
//             >
//               {/* Asymmetric Quote Background Graphic */}
//               <div className="absolute top-4 right-4 text-[#009494]/10 group-hover:text-[#009494]/20 transition-colors pointer-events-none">
//                 <Quote className="w-8 h-8 rotate-180 transform" />
//               </div>

//               <div className="space-y-3.5">
//                 {/* Stars Component Block */}
//                 <div className="flex items-center gap-0.5">
//                   {[...Array(review.stars)].map((_, i) => (
//                     <Star 
//                       key={i} 
//                       className="w-3.5 h-3.5 fill-[#DFA119] text-[#DFA119]" 
//                     />
//                   ))}
//                 </div>

//                 {/* Main Review Body Context */}
//                 <p className="text-gray-300 text-[11px] md:text-xs font-medium leading-relaxed italic">
//                   "{review.text}"
//                 </p>
//               </div>

//               {/* User Profiler Information Block */}
//               <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-4">
//                 <div className="w-9 h-9 rounded-full overflow-hidden border border-[#009494]/20 bg-[#071827] shrink-0">
//                   <img
//                     src={review.image}
//                     alt={review.name}
//                     className="w-full h-full object-cover"
//                     onError={(e) => { e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100%' height='100%' fill='%230F2133'/></svg>"; }}
//                   />
//                 </div>
//                 <div className="min-w-0">
//                   <h4 className="text-xs font-black text-white group-hover:text-[#DFA119] transition-colors truncate">
//                     {review.name}
//                   </h4>
//                   <span className="text-[9px] font-bold text-gray-500 block uppercase tracking-wider mt-0.5">
//                     {review.role}
//                   </span>
//                 </div>
//               </div>

//             </motion.div>
//           ))}
//         </motion.div>

//       </div>
//     </section>
//   );
// };

// export default Reviews;














import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const highImpactReviews = [
  {
    id: 1,
    name: "Amelia",
    // role: "Morden Resident",
    image: "/images/reviews/user1.webp",
    text: "Absolutely fantastic service. Had a severe mouse infestation in our loft. The team arrived on short notice, mapped out structural entry lines, and performed a highly direct pest control treatment.",
  },
  {
    id: 2,
    name: "David clark",
    // role: "Restaurant Owner, London",
    image: "/images/reviews/user2.webp",
    text: "Very straightforward pricing structure. No hidden inspection fees or complex tracking traps. They treated our commercial kitchen area with safe parameters and total operational transparency.",
  },
  {
    id: 3,
    name: "Andrew Oliver",
    // role: "Landlord, Croydon",
    image: "/images/reviews/user6.webp",
    text: "Had a persistent rodent problem across two flat conversion layouts. Ironforce sorted it completely with direct structural proofing and clear treatment steps. Top-tier reliability.",
  },
];

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const textFadeUp = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function IronTestimonials() {
  const navigate = useNavigate();

  return (
    // Matching our unified dark brand system
    <section className="bg-[#131E29] py-20 sm:py-28 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Grid: Exact Asymmetrical Alignment from image_99e11b.png */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-8 mb-16 sm:mb-20">
          <div className="text-left">
            <span className="text-[#EE6002] text-xs font-black uppercase tracking-[0.25em] block mb-3">
              Verified Feedback
            </span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white uppercase">
              Testimonial
            </h2>
          </div>
          
          {/* Top-Right Clean Navigation Trigger Line */}
          {/* <button 
            onClick={() => navigate("/reviews")}
            className="group flex items-center gap-2 text-xs font-black text-gray-400 hover:text-[#EE6002] transition-colors duration-200 uppercase tracking-widest mt-6 sm:mt-0 cursor-pointer border-b border-transparent hover:border-[#EE6002] pb-1"
          >
            <span>View All</span>
            <span className="text-sm transition-transform duration-200 group-hover:translate-x-1">→</span>
          </button> */}
        </div>

        {/* 3-Column Boxless Editorial Layout */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16"
        >
          {highImpactReviews.map((review) => (
            <motion.div
              key={review.id}
              variants={textFadeUp}
              className="flex flex-col justify-between h-full text-left space-y-8"
            >
              {/* Review Text Body Context */}
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium italic relative">
                "{review.text}"
              </p>

              {/* User Identity Info Layout */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                {/* Clean Geometric Rounded Avatar Image */}
                <div className="w-11 h-11 rounded-full overflow-hidden bg-[#1A2633] shrink-0 border-2 border-white/10 group-hover:border-[#EE6002] transition-colors">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                
                <div className="min-w-0">
                  <h4 className="text-sm font-black text-white uppercase tracking-wider mb-0.5">
                    {review.name}
                  </h4>
                  <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-widest">
                    {review.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}