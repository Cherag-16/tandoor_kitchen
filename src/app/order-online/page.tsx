import { redirect } from "next/navigation";
import { restaurantInfo } from "@/data/restaurantInfo";

export const dynamic = "force-dynamic";

export default function OrderOnlineRedirectPage() {
  redirect(restaurantInfo.orderOnlineUrl);
}
