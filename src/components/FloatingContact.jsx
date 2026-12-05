import React from "react";
import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";

/* =========================================================
   OFFICIAL WHATSAPP VECTOR ICON
========================================================= */
const WhatsAppIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/* =========================================================
   FLOATING CONTACT BUTTONS (Call on top, WhatsApp on bottom)
========================================================= */
export default function FloatingContact() {
  const phoneNumber = "+919354910181";
  const formattedNumber = "+91 93549 10181";
  const whatsappUrl = `https://wa.me/919354910181?text=${encodeURIComponent(
    "Hello Dhiraj, I visited your portfolio and would like to connect."
  )}`;

  return (
    <aside
      aria-label="Quick Contact Actions"
      className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-[90] flex flex-col items-end gap-3 select-none"
    >
      {/* =================================================
          1. CALL BUTTON (Top)
      ================================================= */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.4 }}
        className="relative flex items-center group"
      >
        {/* Tooltip Label (Desktop Hover) */}
        <span
          className="
            hidden sm:flex items-center gap-2 mr-3 px-3.5 py-1.5
            rounded-full bg-[#101015]/95 border border-white/10 text-white
            text-xs font-mono tracking-wide shadow-xl backdrop-blur-md
            pointer-events-none opacity-0 translate-x-2
            group-hover:opacity-100 group-hover:translate-x-0
            transition-all duration-200 whitespace-nowrap
          "
        >
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span>Call: {formattedNumber}</span>
        </span>

        {/* Floating Call Button */}
        <motion.a
          href={`tel:${phoneNumber}`}
          aria-label={`Call Dhiraj at ${formattedNumber}`}
          role="button"
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.92 }}
          animate={{
            y: [0, -4, 0],
          }}
          transition={{
            y: {
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="
            relative flex items-center justify-center
            w-12 h-12 sm:w-14 sm:h-14 rounded-full
            bg-gradient-to-tr from-[#1d4ed8] via-[#2563eb] to-[#60a5fa]
            text-white border border-white/20
            shadow-[0_8px_25px_rgba(37,99,235,0.45)]
            hover:shadow-[0_12px_32px_rgba(37,99,235,0.7)]
            transition-shadow duration-300
          "
        >
          {/* Subtle Radar Wave Ping */}
          <span className="absolute inset-0 rounded-full bg-blue-400/35 animate-ping pointer-events-none" />

          {/* Ringing Phone Icon Animation */}
          <motion.div
            animate={{
              rotate: [0, -16, 16, -12, 12, -6, 6, 0],
            }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              repeatDelay: 3.5,
              ease: "easeInOut",
            }}
          >
            <PhoneCall className="w-5 h-5 sm:w-6 sm:h-6 drop-shadow-md" />
          </motion.div>
        </motion.a>
      </motion.div>

      {/* =================================================
          2. WHATSAPP BUTTON (Bottom)
      ================================================= */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.55 }}
        className="relative flex items-center group"
      >
        {/* Tooltip Label (Desktop Hover) */}
        <span
          className="
            hidden sm:flex items-center gap-2 mr-3 px-3.5 py-1.5
            rounded-full bg-[#101015]/95 border border-white/10 text-white
            text-xs font-mono tracking-wide shadow-xl backdrop-blur-md
            pointer-events-none opacity-0 translate-x-2
            group-hover:opacity-100 group-hover:translate-x-0
            transition-all duration-200 whitespace-nowrap
          "
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Chat on WhatsApp</span>
        </span>

        {/* Floating WhatsApp Button */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Dhiraj on WhatsApp"
          role="button"
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.92 }}
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            y: {
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.2,
            },
          }}
          className="
            relative flex items-center justify-center
            w-12 h-12 sm:w-14 sm:h-14 rounded-full
            bg-gradient-to-tr from-[#128C7E] via-[#25D366] to-[#4eed85]
            text-white border border-white/20
            shadow-[0_8px_25px_rgba(37,211,102,0.45)]
            hover:shadow-[0_12px_32px_rgba(37,211,102,0.7)]
            transition-shadow duration-300
          "
        >
          {/* Subtle Radar Wave Ping */}
          <span className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping pointer-events-none [animation-delay:1.5s]" />

          {/* Gentle Pulse WhatsApp Icon */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut",
            }}
          >
            <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-md" />
          </motion.div>
        </motion.a>
      </motion.div>
    </aside>
  );
}

