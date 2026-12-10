import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata = buildPageMetadata({
  title: "Staff Admin Portal",
  description: "Authorized staff dashboard for tandùr Kitchen & Bar.",
  path: "/admin",
  noindex: true,
});

export default function AdminPage() {
  return <AdminDashboard />;
}

