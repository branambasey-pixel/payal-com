import React from "react";
import ProfileCard from "./ProfileCard";
import { CONTACT, PROFILE_NAMES } from "@/lib/constants";

interface Profile {
  id: number;
  attributes: {
    name: string;
    phone_number?: string;
    whatsapp_number?: string;
    image?: {
      data: {
        attributes: {
          url: string;
        };
      };
    };
    featured: boolean;
    sort_order: number;
  };
}

interface FeaturedProfilesProps {
  profiles: Profile[];
  demoImages: string[];
}

export default function FeaturedProfiles({
  profiles,
  demoImages,
}: FeaturedProfilesProps) {
  // If no profiles from CMS, create demo profiles using sample images
  const displayProfiles =
    profiles && profiles.length > 0
      ? profiles
      : Array.from({ length: 15 }, (_, i) => ({
          id: i + 1,
          attributes: {
            name: PROFILE_NAMES[i] || `Collection ${i + 1}`,
            phone_number: CONTACT.PHONE_1,
            whatsapp_number: CONTACT.WHATSAPP_LINK,
            image: {
              data: {
                attributes: {
                  url: demoImages[i % demoImages.length],
                },
              },
            },
            featured: true,
            sort_order: i,
          },
        }));

  return (
    <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-luxury-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-center mb-4 text-luxury-black">
          Exclusive Featured
        </h2>
        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-center mb-16 text-luxury-gold">
          Profiles
        </h3>

        {/* Profile grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayProfiles.slice(0, 15).map((profile, index) => (
            <ProfileCard
              key={profile.id}
              id={profile.id}
              name={profile.attributes.name}
              imageUrl={
                profile.attributes.image?.data?.attributes?.url ||
                demoImages[index % demoImages.length]
              }
              phoneNumber={
                profile.attributes.phone_number || CONTACT.PHONE_1
              }
              whatsappNumber={
                profile.attributes.whatsapp_number || CONTACT.WHATSAPP_LINK
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
