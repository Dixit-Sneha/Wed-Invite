import { HeroSection }        from "@/components/sections/HeroSection";
import { CountdownSection }   from "@/components/sections/CountdownSection";
import { StorySection }       from "@/components/sections/StorySection";
import { CoupleSection }      from "@/components/sections/CoupleSection";
import { EventsTimeline }     from "@/components/sections/EventsTimeline";
import { GallerySection }     from "@/components/sections/GallerySection";
import { VenueSection }       from "@/components/sections/VenueSection";
import { FamilySection }      from "@/components/sections/FamilySection";
import { RSVPSection }        from "@/components/sections/RSVPSection";
import { GuestWishesSection } from "@/components/sections/GuestWishesSection";
import { InstaSection }       from "@/components/sections/InstaSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* 1. Hero / Invitation Card */}
      <HeroSection />

      {/* 2. Countdown to the Big Day */}
      <CountdownSection />

      {/* 3. Our Story — Motion Timeline */}
      <StorySection />

      {/* 4. Meet the Couple */}
      <CoupleSection />

      {/* 5. Events — 20 & 21 November */}
      <EventsTimeline />

      {/* 6. Gallery — Scattered Collage */}
      <GallerySection />

      {/* 7. Venue & Map */}
      <VenueSection />

      {/* 8. Our Families */}
      <FamilySection />

      {/* 9. RSVP Form */}
      <RSVPSection />

      {/* 10. Guest Wishes / Digital Guestbook */}
      <GuestWishesSection />

      {/* 11. Instagram */}
      <InstaSection />
    </main>
  );
}
