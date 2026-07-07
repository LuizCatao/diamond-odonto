"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-6 right-6 z-50 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(0,0,0,0.25)]"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50 [animation-duration:2.4s]" />
      <WhatsAppIcon className="h-7 w-7" />
    </motion.a>
  );
}
