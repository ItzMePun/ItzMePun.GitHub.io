"use client";
// The home page is the Desk OS, which has its own menu bar, so the classic navbar is skipped there.
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function NotOnHome({ children }: { children: ReactNode }) {
	return usePathname() === "/" ? null : children;
}
