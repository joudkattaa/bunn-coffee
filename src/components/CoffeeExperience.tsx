"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { CinemaExperience } from "./CinemaExperience";
import { MenuSection } from "./MenuSection";
import { StorySection } from "./StorySection";
import { RoasterSelection, VisitSection } from "./RoasterSelection";
import { Footer } from "./Footer";
import { ReservationModal } from "./ReservationModal";

export function CoffeeExperience() {
  const [reserveOpen, setReserveOpen] = useState(false);

  return (
    <>
      <Navbar onOpenReserve={() => setReserveOpen(true)} />
      <main>
        <CinemaExperience />
        <RoasterSelection onOpenReserve={() => setReserveOpen(true)} />
        <MenuSection onOpenReserve={() => setReserveOpen(true)} />
        <StorySection onOpenReserve={() => setReserveOpen(true)} />
        <VisitSection onOpenReserve={() => setReserveOpen(true)} />
      </main>
      <Footer />
      <ReservationModal
        open={reserveOpen}
        onClose={() => setReserveOpen(false)}
      />
    </>
  );
}
