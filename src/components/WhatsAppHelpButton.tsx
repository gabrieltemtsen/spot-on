"use client";

import { usePathname } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { DEFAULT_HELP_PHONE, getWhatsAppHelpUrl } from "@/lib/support";

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.53.726 4.892 1.98 6.893L3.16 29l6.308-1.787A12.93 12.93 0 0 0 16.002 29C23.17 29 29 23.168 29 16S23.17 3 16.002 3zm0 23.75a10.7 10.7 0 0 1-5.462-1.497l-.392-.233-3.744 1.06 1.078-3.649-.255-.406A10.703 10.703 0 0 1 5.25 16c0-5.928 4.824-10.75 10.752-10.75 5.927 0 10.75 4.822 10.75 10.75S21.929 26.75 16.002 26.75zm5.898-8.046c-.323-.162-1.912-.943-2.208-1.05-.296-.108-.512-.162-.727.162-.216.323-.834 1.05-1.023 1.266-.188.216-.377.243-.7.08-.323-.161-1.364-.503-2.598-1.603-.96-.857-1.609-1.915-1.797-2.238-.189-.323-.02-.498.142-.659.145-.145.323-.377.485-.566.161-.188.215-.323.323-.538.108-.216.054-.404-.027-.566-.08-.162-.727-1.752-.996-2.398-.262-.63-.529-.545-.727-.555l-.62-.01c-.215 0-.565.08-.861.404-.296.323-1.13 1.104-1.13 2.694s1.157 3.126 1.319 3.342c.161.215 2.277 3.477 5.516 4.875.77.333 1.372.532 1.841.68.773.246 1.477.211 2.033.128.62-.093 1.912-.781 2.181-1.536.27-.754.27-1.4.189-1.535-.08-.135-.296-.216-.62-.377z" />
    </svg>
  );
}

export default function WhatsAppHelpButton() {
  const pathname = usePathname();
  const settings = useQuery(api.settings.getAll);

  // Hide on admin/POS routes
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const phone = settings?.businessPhone?.trim() || DEFAULT_HELP_PHONE;
  const href = getWhatsAppHelpUrl("Hi Spot-On! I need some help.", phone);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contact Spot-On Help Line on WhatsApp (${phone})`}
      title={`Need help? WhatsApp ${phone}`}
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm shadow-lg shadow-black/40 border border-white/20 transition-all hover:scale-105 active:scale-95"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline">Need Help?</span>
    </a>
  );
}
