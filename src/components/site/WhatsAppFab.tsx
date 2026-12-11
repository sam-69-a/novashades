import { MessageCircle } from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import { useSiteContent } from "@/lib/content";

export function WhatsAppFab() {
  const { whatsappHref } = useSiteContent();
  const { pathname } = useLocation();
  if (pathname === "/admin") return null;
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 font-semibold text-white shadow-elevated transition-transform hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
