import type { Metadata } from "next";
import LeadsDashboard from "./LeadsDashboard";

export const metadata: Metadata = { title: "Leads", robots: { index: false } };

// The admin layout checks the user is an admin. This page holds no data itself: the dashboard gets
// it from /api/leads, which does its own admin check.
export default function AdminLeadsPage() {
  return <LeadsDashboard />;
}
