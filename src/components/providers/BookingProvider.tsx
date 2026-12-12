"use client";

import React, { createContext, useContext, useState } from "react";
import dynamic from "next/dynamic";

const ReservationModal = dynamic(
  () => import("@/components/reservations/ReservationModal").then((m) => m.ReservationModal),
  { ssr: false }
);
const PrivateEventModal = dynamic(
  () => import("@/components/reservations/PrivateEventModal").then((m) => m.PrivateEventModal),
  { ssr: false }
);

export type BookingExperience = "kitchen" | "bar";

interface BookingContextValue {
  openReservation: (experience?: BookingExperience) => void;
  openPrivateEvent: (space?: "private-booths" | "cocktail-lounge" | "full-buyout") => void;
}

const BookingContext = createContext<BookingContextValue>({
  openReservation: () => { },
  openPrivateEvent: () => { },
});

export function useBooking() {
  return useContext(BookingContext);
}

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [resOpen, setResOpen] = useState(false);
  const [resExp, setResExp] = useState<BookingExperience>("kitchen");

  const [eventOpen, setEventOpen] = useState(false);
  const [eventSpace, setEventSpace] = useState<"private-booths" | "cocktail-lounge" | "full-buyout">("private-booths");

  const openReservation = (experience: BookingExperience = "kitchen") => {
    setResExp(experience);
    setResOpen(true);
  };

  const openPrivateEvent = (
    space: "private-booths" | "cocktail-lounge" | "full-buyout" = "private-booths"
  ) => {
    setEventSpace(space);
    setEventOpen(true);
  };

  return (
    <BookingContext.Provider value={{ openReservation, openPrivateEvent }}>
      {children}
      {resOpen && (
        <ReservationModal
          isOpen={resOpen}
          defaultExperience={resExp}
          onClose={() => setResOpen(false)}
        />
      )}
      {eventOpen && (
        <PrivateEventModal
          isOpen={eventOpen}
          defaultSpace={eventSpace}
          onClose={() => setEventOpen(false)}
        />
      )}
    </BookingContext.Provider>
  );
};

