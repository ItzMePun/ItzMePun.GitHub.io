"use client";
// Light/dark switch for Desk OS. The choice is saved in localStorage; with no choice the system setting wins.
import { useSyncExternalStore } from "react";

export const THEME_KEY = "desk-theme";
const EVENT = "desk-theme-change";
const media = () => window.matchMedia("(prefers-color-scheme: dark)");

function current(): "light" | "dark" {
	const chosen = document.documentElement.dataset.deskTheme;
	if (chosen === "light" || chosen === "dark") return chosen;
	return media().matches ? "dark" : "light";
}
function subscribe(cb: () => void) {
	const m = media();
	m.addEventListener("change", cb);
	window.addEventListener(EVENT, cb);
	return () => (m.removeEventListener("change", cb), window.removeEventListener(EVENT, cb));
}

export default function ThemeToggle() {
	const theme = useSyncExternalStore(subscribe, current, () => "light" as const);
	const next = theme === "dark" ? "light" : "dark";
	const flip = () => {
		document.documentElement.dataset.deskTheme = next;
		localStorage.setItem(THEME_KEY, next);
		window.dispatchEvent(new Event(EVENT));
	};
	return (
		<button onClick={flip} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}
			className="grid h-7 w-7 place-items-center hover:bg-(--desk-accent) hover:text-white">
			<svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
				{theme === "dark" ? (
					<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>
				) : (
					<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
				)}
			</svg>
		</button>
	);
}
