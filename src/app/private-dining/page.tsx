import { redirect } from "next/navigation";

export default function LegacyPrivateDiningRedirect() {
  redirect("/group-dining");
}
