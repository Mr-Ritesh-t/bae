"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

export function TopNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-6 pointer-events-none">
      {pathname !== "/" ? (
        <button
          onClick={() => router.back()}
          className="text-gray-blue hover:text-deep-blue transition-colors pointer-events-auto"
          aria-label="Go back"
        >
          <ChevronLeft size={28} strokeWidth={1.5} />
        </button>
      ) : null}
    </div>
  );
}
