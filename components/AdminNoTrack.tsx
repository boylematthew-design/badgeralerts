"use client";

import { useEffect } from "react";
import { flagAdminBrowser } from "@/lib/analytics";

// Rendered by the admin layout, after the server has checked the user is an admin.
export default function AdminNoTrack() {
  useEffect(() => flagAdminBrowser({ freshLogin: false }), []);
  return null;
}
