"use client";
// PROTOTYPE: flips the home page between design directions via ?variant=. Throwaway; lives only on the `prototype` branch.
// The bar stays visible in builds on purpose so the static export can be previewed too. Never merge this file to main.
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import type { ProtoData } from "./data";
import Studio from "./variant-studio";
import Garden from "./variant-garden";
import Desk from "./variant-desk";
import Plain from "./variant-plain";

const VARIANTS = [
	{ key: "studio", label: "Studio", inspo: "Dennis Snellenberg" },
	{ key: "garden", label: "Garden", inspo: "Maggie Appleton, Andy Matuschak, Josh Comeau" },
	{ key: "desk", label: "Desk OS", inspo: "Henry Heffernan, Lynn Fisher, Jesse Zhou" },
	{ key: "plain", label: "Plain", inspo: "Lee Robinson, Low-tech Magazine" },
	{ key: "current", label: "Current site", inspo: "what is live now" },
] as const;
type Key = (typeof VARIANTS)[number]["key"];

const EVENT = "prototype-variant";
function read(): Key {
	const v = new URLSearchParams(window.location.search).get("variant");
	return VARIANTS.some((x) => x.key === v) ? (v as Key) : "studio";
}
function subscribe(cb: () => void) {
	window.addEventListener("popstate", cb);
	window.addEventListener(EVENT, cb);
	return () => {
		window.removeEventListener("popstate", cb);
		window.removeEventListener(EVENT, cb);
	};
}
function go(key: Key) {
	const url = new URL(window.location.href);
	url.searchParams.set("variant", key);
	url.hash = "";
	window.history.replaceState(null, "", url);
	window.scrollTo(0, 0);
	window.dispatchEvent(new Event(EVENT));
}

export default function PrototypeSwitcher({ data, current }: { data: ProtoData; current: ReactNode }) {
	const variant = useSyncExternalStore(subscribe, read, () => "studio" as Key);
	const index = VARIANTS.findIndex((v) => v.key === variant);
	const step = (d: number) => go(VARIANTS[(index + d + VARIANTS.length) % VARIANTS.length].key);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			const t = e.target as HTMLElement;
			if (t.closest("input, textarea, [contenteditable]")) return;
			if (e.key === "ArrowLeft") step(-1);
			if (e.key === "ArrowRight") step(1);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	});

	const v = VARIANTS[index];
	return (
		<>
			{variant === "studio" && <Studio {...data} />}
			{variant === "garden" && <Garden {...data} />}
			{variant === "desk" && <Desk {...data} />}
			{variant === "plain" && <Plain {...data} />}
			{variant === "current" && current}
			<div
				role="toolbar"
				aria-label="Prototype variant switcher"
				className="fixed bottom-4 left-1/2 z-[1000] flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#111] p-1 font-sans text-sm text-white shadow-[0_8px_30px_rgba(0,0,0,.35)] ring-1 ring-white/20"
			>
				<button onClick={() => step(-1)} aria-label="Previous variant" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/15">←</button>
				<span className="min-w-36 px-2 sm:min-w-56 text-center" title={`Inspired by ${v.inspo}`}>
					<b>{index + 1}/{VARIANTS.length} {v.label}</b> <span className="hidden text-white/60 sm:inline">· {v.inspo}</span>
				</span>
				<button onClick={() => step(1)} aria-label="Next variant" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/15">→</button>
			</div>
		</>
	);
}
