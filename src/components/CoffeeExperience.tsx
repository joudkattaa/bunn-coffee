"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { CinemaExperience } from "./CinemaExperience";
import { MenuSection } from "./MenuSection";
import { StorySection } from "./StorySection";
import { Footer } from "./Footer";
import { ReservationModal } from "./ReservationModal";

export function CoffeeExperience() {
  const [reserveOpen, setReserveOpen] = useState(false);

  return (
    <>
      <Navbar onOpenReserve={() => setReserveOpen(true)} />
      <main>
        <CinemaExperience />
        <MenuSection onOpenReserve={() => setReserveOpen(true)} />
        <StorySection onOpenReserve={() => setReserveOpen(true)} />
      </main>
      <Footer onOpenReserve={() => setReserveOpen(true)} />
      <ReservationModal
        open={reserveOpen}
        onClose={() => setReserveOpen(false)}
      />
    </>
  );
}
