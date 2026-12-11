"use client";
// The classic navbar belongs to the archived site only; every other page uses the Desk OS look.
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const CLASSIC = ["/classic", "/projects", "/experience", "/personal"];

export default function ClassicOnly({ children }: { children: ReactNode }) {
	const path = usePathname().replace(/\/$/, "");
	return CLASSIC.includes(path) ? children : null;
}
