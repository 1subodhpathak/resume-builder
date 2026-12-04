import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

export default function PageVisitTracker({ site = "resumebuilder" }) {
  const { user, isLoaded, isSignedIn } = useUser();
  const location = useLocation();
  const lastTrackedRef = useRef("");

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user?.id) return;

    const currentPath = `${location.pathname}${location.search}`;
    const key = `${user.id}|${site}|${currentPath}`;
    if (lastTrackedRef.current === key) return;
    lastTrackedRef.current = key;

    const backendUrl =
      import.meta.env.VITE_API_URL ||
      import.meta.env.VITE_BACKEND_URL ||
      import.meta.env.VITE_API_BASE_URL ||
      "https://server.datasenseai.com";

    const userEmail =
      user.primaryEmailAddress?.emailAddress ||
      user.emailAddresses?.[0]?.emailAddress ||
      "";
    const userName = user.fullName || user.firstName || "";

    fetch(`${backendUrl}/careersense/track-visit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        clerkUserId: user.id,
        userEmail,
        userName,
        site,
        path: currentPath,
        fullUrl: window.location.href,
        pageTitle: document.title,
        referrer: document.referrer || ""
      })
    }).catch(() => {});
  }, [isLoaded, isSignedIn, user, location.pathname, location.search, site]);

  return null;
}
