// A single Desk OS window on its own page (404, shared project links), in the same look as the home desktop.
import Link from "next/link";
import type { ReactNode } from "react";
import { NavLinks } from "@/lib/links";
import { deskMono, deskPixel } from "./fonts";
import ThemeToggle from "./theme-toggle";
import "./desk.css";

export default function StandaloneWindow({ title, children, wide = false }: { title: string; children: ReactNode; wide?: boolean }) {
	return (
		<div className={`${deskMono.className} min-h-dvh bg-(--desk-bg) text-(--desk-ink) [background-image:radial-gradient(#ffffff14_1px,transparent_1px)] [background-size:4px_4px]`}>
			<div className="sticky top-0 z-10 flex h-9 items-center justify-between border-b-2 border-(--desk-ink) bg-(--desk-window) px-3 text-sm">
				<Link href="/" className="flex items-center gap-2 font-semibold hover:underline">
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src={NavLinks.logo.icon} alt="" className="desk-logo h-6 w-6" /> PunOS
				</Link>
				<span className="flex items-center gap-2">
					<ThemeToggle />
					<Link href="/" className="border border-(--desk-ink) px-2 hover:bg-(--desk-accent) hover:text-white">← Desktop</Link>
				</span>
			</div>
			<main className="px-2 py-8 md:py-14">
				<section aria-label={title} className={`mx-auto flex flex-col border-2 border-(--desk-ink) bg-(--desk-window) shadow-[6px_6px_0_var(--desk-line)] ${wide ? "max-w-3xl" : "max-w-md"}`}>
					<header className={`${deskPixel.className} flex h-8 items-center justify-between bg-(--desk-accent) px-2 text-xl text-white [background-image:repeating-linear-gradient(0deg,#ffffff22_0_1px,transparent_1px_3px)]`}>
						<span className="truncate">{title}</span>
						<Link href="/" aria-label="Close and go to the desktop" className="grid h-6 w-6 place-items-center border border-white bg-(--desk-window) text-base leading-none text-(--desk-ink) hover:bg-[#d94a3a] hover:text-white">×</Link>
					</header>
					<div className="p-4 text-[15px] leading-relaxed md:p-6">{children}</div>
				</section>
			</main>
		</div>
	);
}
