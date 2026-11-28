import React from "react";
import Image from "next/image";

interface TrustBadgeItem {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
}

const TRUST_BADGES: TrustBadgeItem[] = [
  {
    id: "high-quality",
    icon: "/stickicons/icon.png",
    title: "High Quality",
    subtitle: "crafted from top materials",
  },
  {
    id: "warranty-protection",
    icon: "/stickicons/icon (1).png", // Update with your actual icon path in /public/stickicons
    title: "Warranty Protection",
    subtitle: "Over 2 years",
  },
  {
    id: "free-shipping",
    icon: "/stickicons/vector.png", // Update with your actual icon path in /public/stickicons
    title: "Free Shipping",
    subtitle: "Order over 150 $",
  },
  {
    id: "support",
    icon: "/stickicons/icon4.png", // Update with your actual icon path in /public/stickicons
    title: "24 / 7 Support",
    subtitle: "Dedicated support",
  },
];

const TrustBadges = () => {
  return (
    <section className="w-full bg-white py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_BADGES.map((badge) => (
          <div key={badge.id} className="flex items-center gap-2 justify-center">
            <Image
              src={badge.icon}
              alt={badge.title}
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 object-contain"
            />
            <div className="flex flex-col">
              <h2 className="text-base font-medium text-neutral-800">
                {badge.title}
              </h2>
              <p className="text-xs text-neutral-500">{badge.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustBadges;