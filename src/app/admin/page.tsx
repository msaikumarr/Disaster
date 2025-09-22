import { redirect } from "next/navigation";

export default function AdminIndexPage() {
  // Redirect to /admin/dashboard
  redirect("/admin/dashboard");
  return null;
}
