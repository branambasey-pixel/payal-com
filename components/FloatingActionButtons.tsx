"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export default function FloatingActionButtons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
      {/* WhatsApp Button */}
      <a
        href={CONTACT.WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-white rounded-full shadow-luxury hover:shadow-luxury-lg transition-all duration-200 hover:scale-110 active:scale-95 group"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle size={24} />
      </a>

      {/* Call Button */}
      <a
        href={CONTACT.PHONE_1_LINK}
        className="flex items-center justify-center w-14 h-14 bg-luxury-black hover:bg-luxury-black/80 text-luxury-gold rounded-full shadow-dark hover:shadow-luxury-lg transition-all duration-200 hover:scale-110 active:scale-95"
        aria-label="Call us"
        title="Call"
      >
        <Phone size={24} />
      </a>
    </div>
  );
}
