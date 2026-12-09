'use client';

import { useState } from 'react';
import Opening from '@/components/Opening';
import MusicToggle from '@/components/MusicToggle';
import Hero from '@/components/Hero';
import StoryBook from '@/components/StoryBook';
import Profile from '@/components/Profile';
import Transition from '@/components/Transition';
import CoupleCountdown from '@/components/CoupleCountdown';
import HaldiSection from '@/components/events/HaldiSection';
import MehendiSection from '@/components/events/MehendiSection';
import SangeetSection from '@/components/events/SangeetSection';
import WeddingSection from '@/components/events/WeddingSection';
import Timeline from '@/components/Timeline';
import SchedulesTabs from '@/components/SchedulesTabs';
import Gallery from '@/components/Gallery';
import Venue from '@/components/Venue';
import RSVP from '@/components/RSVP';
import ThankYou from '@/components/ThankYou';
import SectionNav from '@/components/SectionNav';
import weddingData from '@/data/weddingData.json';

export default function Home() {
  const [opened, setOpened] = useState(false);

  return (
    <main>
      <Opening onOpened={() => setOpened(true)} />
      {opened && <MusicToggle />}
      {opened && <SectionNav />}

      <Hero />
      <StoryBook />
      <Profile person={weddingData.groom} variant="groom" />
      <Transition />
      <Profile person={weddingData.bride} variant="bride" />
      <CoupleCountdown />
      <Timeline />

      <HaldiSection />
      <MehendiSection />
      <SangeetSection />
      <WeddingSection />
      <SchedulesTabs />

      <Gallery />
      <Venue />
      <RSVP />
      <ThankYou />
    </main>
  );
}
