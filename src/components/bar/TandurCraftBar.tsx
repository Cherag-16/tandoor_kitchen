"use client";

import React from "react";
import { CraftBarSection } from "@/components/bar/CraftBarSection";

interface TandurCraftBarProps {
  onOpenReservation?: () => void;
}

export const TandurCraftBar: React.FC<TandurCraftBarProps> = ({ onOpenReservation }) => {
  return <CraftBarSection onOpenReservation={onOpenReservation} isStandalonePage={false} />;
};
