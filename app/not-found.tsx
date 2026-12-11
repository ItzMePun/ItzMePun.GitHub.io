import type { Metadata } from "next";
import Link from "next/link";
import StandaloneWindow from "@/app/ui/desk/standalone";
import { deskPixel } from "@/app/ui/desk/fonts";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
	return (
		<StandaloneWindow title="error.exe">
			<div className="flex gap-4">
				<svg viewBox="0 0 24 24" className="h-12 w-12 shrink-0" aria-hidden>
					<circle cx="12" cy="12" r="10" fill="#d94a3a" stroke="#1d1d1d" strokeWidth="1.2" />
					<path d="m8 8 8 8M16 8l-8 8" stroke="#fff" strokeWidth="2.2" />
				</svg>
				<div className="space-y-2">
					<h1 className={`${deskPixel.className} text-3xl leading-none`}>404: file not found</h1>
					<p>This page doesn’t exist, or it moved when the site turned into PunOS.</p>
				</div>
			</div>
			<div className="mt-6 flex justify-end">
				<Link href="/" className="border-2 border-(--desk-ink) bg-(--desk-window) px-4 py-1 shadow-[2px_2px_0_var(--desk-line)] hover:bg-(--desk-accent) hover:text-white active:translate-x-px active:translate-y-px active:shadow-none">
					Back to desktop
				</Link>
			</div>
		</StandaloneWindow>
	);
}
