"use client";
// PROTOTYPE: the home page variants bring their own navigation, so the site navbar is skipped there.
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function NotOnHome({ children }: { children: ReactNode }) {
	return usePathname() === "/" ? null : children;
}
