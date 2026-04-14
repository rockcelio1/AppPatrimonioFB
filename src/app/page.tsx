
import { redirect } from "next/navigation";

export default function RootPage() {
  // Logic for auth check would go here
  redirect("/login");
}
