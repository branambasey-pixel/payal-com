"use client";

import React from "react";
import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/constants";

interface ProfileCardProps {
  id: number;
  name: string;
  imageUrl?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
}

export default function ProfileCard({
  id,
  name,
  imageUrl,
  phoneNumber = CONTACT.PHONE_1,
  whatsappNumber = CONTACT.WHATSAPP_LINK,
}: ProfileCardProps) {
  return (
    <div className="bg-luxury-white rounded-xl overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-300 hover:scale-105 group">
      {/* Image container */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-gradient-to-br from-luxury-gold-light to-luxury-gold-dark/20">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border-2 border-luxury-gold/30" />
          </div>
        )}

        {/* Gold border overlay */}
        <div className="absolute inset-0 border-4 border-luxury-gold/0 group-hover:border-luxury-gold/20 transition-all duration-300" />
      </div>

      {/* Content */}
      <div className="p-6 sm:p-8">
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-luxury-black mb-6 text-center line-clamp-2">
          {name}
        </h3>

        {/* Buttons container */}
        <div className="flex gap-4 sm:gap-3">
          {/* Call button */}
          <a
            href={phoneNumber.replace(/\s+/g, "")}
            className="flex-1 flex items-center justify-center gap-2 bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-white py-3 sm:py-2 px-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-luxury-md active:scale-95"
            aria-label="Call"
          >
            <Phone size={18} className="flex-shrink-0" />
            <span className="hidden sm:inline text-sm">Call</span>
          </a>

          {/* WhatsApp button */}
          <a
            href={whatsappNumber}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 border-2 border-luxury-gold hover:bg-luxury-gold/10 text-luxury-gold hover:text-luxury-gold-dark py-3 sm:py-2 px-3 rounded-lg font-semibold transition-all duration-200 active:scale-95"
            aria-label="WhatsApp"
          >
            <MessageCircle size={18} className="flex-shrink-0" />
            <span className="hidden sm:inline text-sm">WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
