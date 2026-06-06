// import { Link } from "react-router-dom";

// const Footer = () => {
//   return (
//     <footer className="bg-[#0b3f43] text-white pt-14 pb-6">
//       <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-4 gap-8">
//         <div>
//           <img src="/images/logo.png" alt="QuickGuard Services" className="h-20 bg-white p-2 rounded-xl mb-4" />
//           <p className="text-gray-200">
//             Professional pest control services in Richmond and London.
//           </p>
//         </div>

//         <div>
//           <h3 className="text-xl font-bold mb-4 text-[#d3ad52]">Quick Links</h3>
//           <div className="flex flex-col gap-2">
//             <Link to="/">Home</Link>
//             <Link to="/about-us">About Us</Link>
//             <Link to="/services">Services</Link>
//             <Link to="/contact-us">Contact Us</Link>
//           </div>
//         </div>

//         <div>
//           <h3 className="text-xl font-bold mb-4 text-[#d3ad52]">Services</h3>
//           <p>Rat Control</p>
//           <p>Mice Control</p>
//           <p>Bed Bugs Treatment</p>
//           <p>Cockroach Control</p>
//         </div>

//         <div>
//           <h3 className="text-xl font-bold mb-4 text-[#d3ad52]">Contact</h3>
//           <p>Richmond, London</p>
//           <p>07405 134787</p>
//           <p>info@quickguardservices.co.uk</p>
//         </div>
//       </div>

//       <div className="text-center border-t border-white/20 mt-10 pt-5 text-sm">
//         © 2026 QuickGuard Services. All Rights Reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;











// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// const Footer = () => {
//   return (
//     <footer className="bg-[#131452] text-white pt-16 pb-6 relative overflow-hidden border-t border-[#962065]/20">
//       {/* Background Subtle Gradient Glow */}
//       <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#962065]/10 rounded-full blur-3xl pointer-events-none" />
      
//       <div className="max-w-7xl mx-auto px-5 grid sm:grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
//         {/* Brand Column */}
//         <div className="space-y-4">
//           <img 
//             src="/images/logo.png" 
//             alt="Paramit Services" 
//             className="h-16 bg-white p-2 rounded-xl object-contain shadow-md" 
//           />
//           <p className="text-white/70 text-sm leading-relaxed max-w-xs">
//             Professional and reliable pest control solutions tailored for homes and businesses across Sutton.
//           </p>
//         </div>

//         {/* Quick Links Column */}
//         <div>
//           <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#962065]">
//             Quick Links
//           </h3>
//           <div className="flex flex-col gap-3 text-sm text-white/80 font-medium">
//             {[
//               { name: "Home", path: "/" },
//               { name: "About Us", path: "/about-us" },
//               { name: "Services", path: "/services" },
//               { name: "Contact Us", path: "/contact-us" }
//             ].map((link) => (
//               <Link 
//                 key={link.name} 
//                 to={link.path}
//                 className="hover:text-[#962065] transition-all duration-200 transform hover:translate-x-1 inline-block"
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>
//         </div>

//         {/* Services Column */}
//         <div>
//           <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#962065]">
//             Services
//           </h3>
//           <div className="flex flex-col gap-3 text-sm text-white/80">
//             <p className="hover:text-[#962065] cursor-pointer transition">Rat & mice Control</p>
//             <p className="hover:text-[#962065] cursor-pointer transition">Bed Bugs Control</p>
//             <p className="hover:text-[#962065] cursor-pointer transition">Carpet Moth Treatment</p>
//             <p className="hover:text-[#962065] cursor-pointer transition">Safe Pest Removal</p>
//           </div>
//         </div>

//         {/* Contact Info Column */}
//         <div>
//           <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#962065]">
//             Contact Us
//           </h3>
//           <div className="flex flex-col gap-3 text-sm text-white/80">
//             <p className="flex items-center gap-2">
//               <span className="text-[#962065]">📍</span> Sutton, UK
//             </p>
//             <a href="tel:07405134787" className="flex items-center gap-2 hover:text-[#962065] transition w-max">
//               <span className="text-[#962065]">📞</span> 07405 134787
//             </a>
//             <a href="mailto:info@paramitservices.co.uk" className="flex items-center gap-2 hover:text-[#962065] transition w-max break-all">
//               <span className="text-[#962065]">✉️</span> info@pestcontrolsutton.uk
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Copyright Bar */}
//       <div className="max-w-7xl mx-auto px-5 mt-14 pt-6 border-t border-white/10 text-center text-xs md:text-sm text-white/50 tracking-wide">
//         © {new Date().getFullYear()} Paramit Services. All Rights Reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;








// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// const Footer = () => {
//   return (
//     <footer className="bg-[#131452] text-white pt-16 pb-6 relative overflow-hidden border-t border-[#962065]/20">
//       {/* Background Subtle Gradient Glow */}
//       <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#962065]/10 rounded-full blur-3xl pointer-events-none" />
      
//       <div className="max-w-7xl mx-auto px-5 grid sm:grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
//         {/* Brand Column */}
//         <div className="space-y-4">
//           <img 
//             src="/images/logo.png" 
//             alt="Paramit Services" 
//             className="h-16 bg-white p-2 rounded-xl object-contain shadow-md" 
//           />
//           <p className="text-white/70 text-sm leading-relaxed max-w-xs">
//             Professional and reliable pest control solutions tailored for homes and businesses across Sutton.
//           </p>
//         </div>

//         {/* Quick Links Column */}
//         <div>
//           <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#962065]">
//             Quick Links
//           </h3>
//           <div className="flex flex-col gap-3 text-sm text-white/80 font-medium">
//             {[
//               { name: "Home", path: "/" },
//               { name: "About Us", path: "/about-us" },
//               { name: "Services", path: "/services" },
//               { name: "Contact Us", path: "/contact-us" }
//             ].map((link) => (
//               <Link 
//                 key={link.name} 
//                 to={link.path}
//                 className="hover:text-[#962065] transition-all duration-200 transform hover:translate-x-1 inline-block"
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>
//         </div>

//         {/* Services Column - Updated with Link and State Navigation */}
//         <div>
//           <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#962065]">
//             Services
//           </h3>
//           <div className="flex flex-col gap-3 text-sm text-white/80">
//             <input type="hidden" /> {/* Utility alignment anchor */}
//             <Link 
//               to="/services" 
//               state={{ scrollToService: "Rats & Mice Control", category: "Rodents & Wildlife" }}
//               className="hover:text-[#962065] cursor-pointer transition inline-block"
//             >
//               Rat & mice Control
//             </Link>
//             <Link 
//               to="/services" 
//               state={{ scrollToService: "Bed Bugs Control", category: "Insects" }}
//               className="hover:text-[#962065] cursor-pointer transition inline-block"
//             >
//               Bed Bugs Control
//             </Link>
//             <Link 
//               to="/services" 
//               state={{ scrollToService: "Carpet Moth Control Treatment", category: "Insects" }}
//               className="hover:text-[#962065] cursor-pointer transition inline-block"
//             >
//               Carpet Moth Treatment
//             </Link>
//             {/* <Link 
//               to="/services" 
//               state={{ scrollToService: "Hygiene & Proofing Services", category: "Birds & Prevention" }}
//               className="hover:text-[#962065] cursor-pointer transition inline-block"
//             >
//               Safe Pest Removal
//             </Link> */}

// {/* Safe Pest Removal - Isko click karne se ab 'All' state trigger hogi aur sari services dikhengi */}
//     <Link 
//       to="/services" 
//       state={{ scrollToService: null, category: "All" }}
//       className="hover:text-[#962065] cursor-pointer transition inline-block"
//     >
//       Safe Pest Removal
//     </Link>


//           </div>
//         </div>

//         {/* Contact Info Column */}
//         <div>
//           <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#962065]">
//             Contact Us
//           </h3>
//           <div className="flex flex-col gap-3 text-sm text-white/80">
//             <p className="flex items-center gap-2">
//               <span className="text-[#962065]">📍</span> Sutton, UK
//             </p>
//             <a href="tel:07405134787" className="flex items-center gap-2 hover:text-[#962065] transition w-max">
//               <span className="text-[#962065]">📞</span> 07405 134787
//             </a>
//             <a href="mailto:info@paramitservices.co.uk" className="flex items-center gap-2 hover:text-[#962065] transition w-max break-all">
//               <span className="text-[#962065]">✉️</span> info@pestcontrolsutton.uk
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Copyright Bar */}
//       <div className="max-w-7xl mx-auto px-5 mt-14 pt-6 border-t border-white/10 text-center text-xs md:text-sm text-white/50 tracking-wide">
//         © {new Date().getFullYear()} Paramit Services. All Rights Reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;














// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// const fadeUp = {
//   hidden: { opacity: 0, y: 30 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
// };

// const stagger = {
//   hidden: {},
//   show: {
//     transition: {
//       staggerChildren: 0.12,
//     },
//   },
// };

// const Footer = () => {
//   return (
//     <motion.footer
//       initial="hidden"
//       whileInView="show"
//       viewport={{ once: true, amount: 0.2 }}
//       variants={stagger}
//       className="bg-[#0F2133] text-white pt-16 pb-6 relative overflow-hidden border-t border-[#009494]/20"
//     >
//       <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#009494_1px,transparent_1px)] [background-size:28px_28px]" />

//       <motion.div
//         animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
//         transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#009494]/10 rounded-full blur-3xl pointer-events-none"
//       />

//       <motion.div
//         animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
//         transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute -left-20 -top-20 w-80 h-80 bg-[#DFA119]/10 rounded-full blur-3xl pointer-events-none"
//       />

//       <div className="max-w-7xl mx-auto px-5 grid sm:grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
//         <motion.div variants={fadeUp} className="space-y-4">
//           <motion.img
//             whileHover={{ scale: 1.04 }}
//             src="/images/logo.webp"
//             alt="SafeSphere Services"
//             className="h-16 bg-white p-2 rounded-xl object-contain shadow-lg shadow-black/20"
//           />

//           <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
//             Professional and reliable pest control solutions tailored for homes
//             and businesses across Morden and surrounding areas.
//           </p>
//         </motion.div>

//         <motion.div variants={fadeUp}>
//           <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#DFA119]">
//             Quick Links
//           </h3>

//           <div className="flex flex-col gap-3 text-sm text-gray-300 font-medium">
//             {[
//               { name: "Home", path: "/" },
//               { name: "About Us", path: "/about-us" },
//               { name: "Services", path: "/services" },
//               { name: "Contact Us", path: "/contact-us" },
//             ].map((link) => (
//               <motion.div
//                 key={link.name}
//                 whileHover={{ x: 5 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 <Link
//                   to={link.path}
//                   className="hover:text-[#009494] transition-all duration-200 inline-block"
//                 >
//                   {link.name}
//                 </Link>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         <motion.div variants={fadeUp}>
//           <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#DFA119]">
//             Services
//           </h3>

//           <div className="flex flex-col gap-3 text-sm text-gray-300">
//             {[
//               {
//                 name: "Rat & Mice Control",
//                 state: {
//                   scrollToService: "Rats & Mice Control",
//                   category: "Rodents & Wildlife",
//                 },
//               },
//               {
//                 name: "Bed Bugs Control",
//                 state: {
//                   scrollToService: "Bed Bugs Control",
//                   category: "Insects",
//                 },
//               },
//               {
//                 name: "Carpet Moth Treatment",
//                 state: {
//                   scrollToService: "Carpet Moth Control Treatment",
//                   category: "Insects",
//                 },
//               },
//               {
//                 name: "Safe Pest Removal",
//                 state: { scrollToService: null, category: "All" },
//               },
//             ].map((service) => (
//               <motion.div
//                 key={service.name}
//                 whileHover={{ x: 5 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 <Link
//                   to="/services"
//                   state={service.state}
//                   className="hover:text-[#009494] cursor-pointer transition inline-block"
//                 >
//                   {service.name}
//                 </Link>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         <motion.div variants={fadeUp}>
//           <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#DFA119]">
//             Contact Us
//           </h3>

//           <div className="flex flex-col gap-3 text-sm text-gray-300">
//             <p className="flex items-center gap-2">
//               <span className="text-[#DFA119]">📍</span> Morden, UK
//             </p>

//             <motion.a
//               whileHover={{ x: 5 }}
//               href="tel:07448101275"
//               className="flex items-center gap-2 hover:text-[#009494] transition w-max"
//             >
//               <span className="text-[#DFA119]">📞</span> 07448 101275
//             </motion.a>

//             <motion.a
//               whileHover={{ x: 5 }}
//               href="mailto:info@safesphereservices.uk"
//               className="flex items-center gap-2 hover:text-[#009494] transition w-max break-all"
//             >
//               <span className="text-[#DFA119]">✉️</span>
//               info@pestcontrolmorden.uk
//             </motion.a>
//           </div>
//         </motion.div>
//       </div>

//       <motion.div
//         variants={fadeUp}
//         className="max-w-7xl mx-auto px-5 mt-14 pt-6 border-t border-[#009494]/20 text-center text-xs md:text-sm text-gray-400 tracking-wide relative z-10"
//       >
//         © {new Date().getFullYear()} SafeSphere Services. All Rights Reserved.
//       </motion.div>
//     </motion.footer>
//   );
// };

// export default Footer;














import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const Footer = () => {
  return (
    <motion.footer
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={stagger}
      className="bg-[#131E29] text-white pt-16 pb-6 relative overflow-hidden border-t border-[#EE6002]/20"
    >
      {/* 🎯 Purana Layout Style: Radial Gradient Dot Matrix (Ironforce Color Shift) */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#EE6002_1px,transparent_1px)] [background-size:28px_28px]" />

      {/* 🎯 Purana Layout Style: Right Bottom Floating Glow Circle */}
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#EE6002]/10 rounded-full blur-3xl pointer-events-none"
      />

      {/* 🎯 Purana Layout Style: Left Top Floating Glow Circle */}
      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-20 -top-20 w-80 h-80 bg-white/[0.03] rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-5 grid sm:grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
        
        {/* 1️⃣ Brand Segment */}
        <motion.div variants={fadeUp} className="space-y-4">
          <motion.img
            whileHover={{ scale: 1.04 }}
            src="/images/ironlog.webp"
            alt="Ironforce Pest Control"
            className="h-16 bg-white p-2 rounded-xl object-contain shadow-lg shadow-black/20"
          />

          <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
            Professional and reliable pest control solutions tailored for homes
            and businesses across Morden and surrounding areas.
          </p>
        </motion.div>

        {/* 2️⃣ Navigation Segment */}
        <motion.div variants={fadeUp}>
          <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#EE6002]">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-300 font-medium">
            {[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about-us" },
              { name: "Services", path: "/services" },
              { name: "Contact Us", path: "/contact-us" },
            ].map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  to={link.path}
                  className="hover:text-[#EE6002] transition-all duration-200 inline-block"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 3️⃣ Custom Targets Segment */}
        <motion.div variants={fadeUp}>
          <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#EE6002]">
            Services
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-300">
            {[
              {
                name: "Rat & Mice Control",
                state: {
                  scrollToService: "Rats & Mice Control",
                  category: "Rodents & Wildlife",
                },
              },
              {
                name: "Bed Bugs Control",
                state: {
                  scrollToService: "Bed Bugs Control",
                  category: "Insects",
                },
              },
              {
                name: "Carpet Moth Treatment",
                state: {
                  scrollToService: "Carpet Moth Control Treatment",
                  category: "Insects",
                },
              },
              {
                name: "Safe Pest Removal",
                state: { scrollToService: null, category: "All" },
              },
            ].map((service) => (
              <motion.div
                key={service.name}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  to="/services"
                  state={service.state}
                  className="hover:text-[#EE6002] cursor-pointer transition inline-block"
                >
                  {service.name}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 4️⃣ Strategic Communication Panel */}
        <motion.div variants={fadeUp}>
          <h3 className="text-lg font-black mb-4 uppercase tracking-wider text-[#EE6002]">
            Contact Us
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-300">
            <p className="flex items-center gap-2">
              <span className="text-[#EE6002]">📍</span> Soho, UK
            </p>

            <motion.a
              whileHover={{ x: 5 }}
              href="tel:07405 613595"
              className="flex items-center gap-2 hover:text-[#EE6002] transition w-max"
            >
              <span className="text-[#EE6002]">📞</span> 07405 613595
            </motion.a>

            <motion.a
              whileHover={{ x: 5 }}
              href="mailto:info@pestcontrolsoho.uk"
              className="flex items-center gap-2 hover:text-[#EE6002] transition w-max break-all"
            >
              <span className="text-[#EE6002]">✉️</span>
              info@pestcontrolsoho.uk
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Sub-Copyright Section */}
      <motion.div
        variants={fadeUp}
        className="max-w-7xl mx-auto px-5 mt-14 pt-6 border-t border-[#EE6002]/20 text-center text-xs md:text-sm text-gray-400 tracking-wide relative z-10"
      >
        © {new Date().getFullYear()} IRONFORCE. All Rights Reserved.
      </motion.div>
    </motion.footer>
  );
};

export default Footer;