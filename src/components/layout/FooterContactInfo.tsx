"use client";

import { useEffect, useState } from "react";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import { SocialLinks } from "@/components/ui/SocialLinks";
import {
  getPublicContactSettings,
  type PublicContactSettings,
} from "@/services/contact";

export function FooterContactInfo() {
  const [info, setInfo] = useState<PublicContactSettings>({
    contactEmail: "ktgveda@gmail.com",
    address: "A523, T3, NX-One, Tech Zone IV, Greater Noida West, 201306",
  });

  useEffect(() => {
    getPublicContactSettings()
      .then((data) => {
        if (data) setInfo((prev) => ({ ...prev, ...data }));
      })
      .catch(() => {});
  }, []);

  return (
    <div className="lg:col-span-3 space-y-4">
      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E9F1E5]">
        Get in Touch
      </h3>
      <ul className="space-y-3 text-sm sm:text-base text-white/90">
        {info.contactEmail && (
          <li className="flex items-start gap-2.5">
            <MailIcon className="h-4 w-4 mt-1 shrink-0 text-[#E9F1E5]" />
            <a href={`mailto:${info.contactEmail}`} className="hover:text-white hover:underline break-all">
              {info.contactEmail}
            </a>
          </li>
        )}
        {info.contactPhone && (
          <li className="flex items-start gap-2.5">
            <PhoneIcon className="h-4 w-4 mt-1 shrink-0 text-[#E9F1E5]" />
            <a href={`tel:${info.contactPhone}`} className="hover:text-white hover:underline">
              {info.contactPhone}
            </a>
          </li>
        )}
        {info.address && (
          <li className="flex items-start gap-2.5">
            <MapPinIcon className="h-4 w-4 mt-1 shrink-0 text-[#E9F1E5]" />
            <span>{info.address}</span>
          </li>
        )}
      </ul>

      <div className="pt-2">
        <SocialLinks variant="dark" />
      </div>
    </div>
  );
}
