"use client";
// The site as a small retro operating system: desktop icons open draggable windows.
// Windows: about, projects folder (p:<slug>), experience list (e:<slug>), personal folder (h:<slug>), contact, archive.
import { useEffect, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ProjectProps } from "@/lib/props";
import type { Experience } from "@/lib/getExperience";
import type { PersonalEntry } from "@/lib/personal";
import { contactInfo } from "@/lib/contact-info";
import { NavLinks } from "@/lib/links";
import { deskMono, deskPixel } from "./fonts";
import ThemeToggle from "./theme-toggle";
import "./desk.css";
import { ARCHIVE_HASH, ARCHIVE_KEY, ARCHIVE_URL, sha256 } from "./archive";

type Props = { about: string; resume: string; projects: ProjectProps[]; experiences: Experience[]; personal: PersonalEntry[] };
// The boot screen plays once per visit: until the tab is closed (sessionStorage).
const BOOT_KEY = "desk-booted";
const bootSeen = () => sessionStorage.getItem(BOOT_KEY) === "1";

type Win = { id: string; title: string; x: number; y: number; z: number; w: number };
const topZ = (ws: Win[]) => Math.max(10, ...ws.map((w) => w.z)) + 1;

const NAME = "Pun Phanasomburna";
const ROLE = "Electronic & Computer Engineering student, University of Nottingham";

// Pixel icons for apps that have no hand-drawn button yet.
const PIXEL = {
	chip: <><rect x="6" y="6" width="12" height="12" fill="#5b8a8a" stroke="#1d1d1d" strokeWidth="1.2" /><path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" stroke="#1d1d1d" /></>,
	pdf: <><path d="M6 3h9l4 4v14H6Z" fill="#fff" stroke="#1d1d1d" strokeWidth="1.2" /><rect x="8" y="12" width="9" height="5" fill="#d94a3a" /></>,
	lock: <><rect x="5" y="11" width="14" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.5" /></>,
	todo: <><rect x="4" y="4" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" /><path d="M8 16 16 8M10 8h6v6" fill="none" stroke="currentColor" strokeWidth="1.2" /></>,
};
function AppIcon({ src, pixel }: { src?: string; pixel?: keyof typeof PIXEL }) {
	return src ? (
		// eslint-disable-next-line @next/next/no-img-element
		<img src={src} alt="" className="h-14 w-14 object-contain drop-shadow-[2px_2px_0_#0005]" />
	) : (
		<svg viewBox="0 0 24 24" className="h-14 w-14 p-1 drop-shadow-[2px_2px_0_#0004]">{PIXEL[pixel!]}</svg>
	);
}

function Thumb({ src }: { src: string }) {
	return (
		<span className="block h-16 w-16 overflow-hidden border border-(--desk-ink) bg-(--desk-thumb) group-hover:outline group-hover:outline-2 group-hover:outline-(--desk-accent)">
			{src ? (
				// eslint-disable-next-line @next/next/no-img-element
				<img src={src} alt="" className="h-full w-full object-cover" />
			) : (
				<svg viewBox="0 0 24 24" className="h-full w-full p-3">{PIXEL.todo}</svg>
			)}
		</span>
	);
}

const Md = ({ children }: { children: string }) => (
	<div className="markdown-body desk-prose">
		<Markdown remarkPlugins={[remarkGfm]}>{children}</Markdown>
	</div>
);

function ArchiveLogin() {
	const [error, setError] = useState(false);
	const submit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const value = String(new FormData(e.currentTarget).get("password") ?? "");
		if ((await sha256(value)) !== ARCHIVE_HASH) return setError(true);
		sessionStorage.setItem(ARCHIVE_KEY, "1");
		window.location.href = ARCHIVE_URL;
	};
	return (
		<form onSubmit={submit} className="relative space-y-3">
			{/* Sticky note: the password is meant to be easy to find */}
			<p aria-label="Sticky note: password is password"
				className={`${deskPixel.className} absolute -right-1 top-0 rotate-6 bg-[#ffe873] px-3 text-[#1d1d1d] pb-3 pt-2 text-xl leading-none shadow-[2px_3px_0_#0003] [clip-path:polygon(0_0,100%_0,100%_85%,88%_100%,0_100%)]`}>
				password:<br />password
			</p>
			<p className="pr-24">This folder holds the old version of the site.</p>
			<label className="block" htmlFor="archive-password">Password</label>
			<input id="archive-password" name="password" type="password" autoFocus autoComplete="off"
				className="w-full border-2 border-(--desk-ink) bg-(--desk-input) px-2 py-1 outline-none focus:border-(--desk-accent)" />
			{error && <p className="text-(--desk-error)" role="alert">Wrong password.</p>}
			<button className="border-2 border-(--desk-ink) bg-(--desk-window) px-4 py-1 shadow-[2px_2px_0_var(--desk-line)] active:translate-x-px active:translate-y-px active:shadow-none">Open</button>
		</form>
	);
}

export default function Desk({ about, resume, projects, experiences, personal }: Props) {
	const [bootDone, setBooted] = useState(false);
	const seen = useSyncExternalStore(() => () => {}, bootSeen, () => false);
	const booted = bootDone || seen;
	const [wins, setWins] = useState<Win[]>([]);
	const [clock, setClock] = useState("");

	const open = (id: string, title: string, w = 560) =>
		setWins((ws) => {
			const z = topZ(ws);
			if (ws.some((x) => x.id === id)) return ws.map((x) => (x.id === id ? { ...x, z } : x));
			const n = ws.length % 5;
			return [...ws, { id, title, w, x: 180 + n * 70, y: 70 + n * 48, z }];
		});
	const close = (id: string) => setWins((ws) => ws.filter((x) => x.id !== id));
	const focus = (id: string) => setWins((ws) => ws.map((x) => (x.id === id ? { ...x, z: topZ(ws) } : x)));
	const moveTo = (id: string, x: number, y: number) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, x, y } : w)));

	useEffect(() => {
		const t = setTimeout(() => {
			sessionStorage.setItem(BOOT_KEY, "1");
			setBooted(true);
			open("about", "about_me.txt", 520);
		}, bootSeen() ? 0 : 1600);
		const tick = () => setClock(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
		tick();
		const c = setInterval(tick, 10_000);
		return () => (clearTimeout(t), clearInterval(c));
	}, []);

	const skipBoot = () => {
		if (booted) return;
		sessionStorage.setItem(BOOT_KEY, "1");
		setBooted(true);
		open("about", "about_me.txt", 520);
	};

	const body = (id: string): ReactNode => {
		if (id === "about")
			return (
				<div className="space-y-3">
					<p className={`${deskPixel.className} text-3xl leading-none`}>{NAME}</p>
					<p className="opacity-70">{ROLE}</p>
					<p>{about}</p>
					<p className="opacity-70">Click the icons on the desktop to look around.</p>
				</div>
			);
		if (id === "projects")
			return (
				<div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
					{projects.map((p) => (
						<button key={p.slug} onClick={() => open(`p:${p.slug}`, `${p.slug}.md`, 620)} className="group flex flex-col items-center gap-1 p-1 text-center text-xs">
							<Thumb src={p.thumbnail} />
							<span className="group-hover:bg-(--desk-accent) group-hover:text-white">{p.name}</span>
						</button>
					))}
				</div>
			);
		if (id.startsWith("p:")) {
			const p = projects.find((x) => x.slug === id.slice(2))!;
			return (
				<>
					{p.thumbnail && (
						// eslint-disable-next-line @next/next/no-img-element
						<img src={p.thumbnail} alt={p.name} className="mb-3 w-full border border-(--desk-ink)" />
					)}
					<Md>{p.content.trim() || p.summary}</Md>
					{p.pictures.length > 0 && <Gallery pictures={p.pictures} alt={p.name} />}
					<a href={`/projects/${p.slug}/`} className="mt-4 inline-block underline hover:bg-(--desk-accent) hover:text-white">Open as its own page (to share)</a>
				</>
			);
		}
		if (id === "experience")
			return (
				<ul className="divide-y divide-(--desk-ink)/20 text-sm">
					{experiences.map((e) => (
						<li key={e.slug}>
							<button onClick={() => open(`e:${e.slug}`, `${e.slug}.md`, 600)} className="flex w-full items-center gap-3 py-2 text-left hover:bg-(--desk-accent) hover:text-white">
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src={e.thumbnail} alt="" className="h-10 w-10 shrink-0 border border-(--desk-ink) bg-white object-contain" />
								<span className="flex-1"><b>{e.employer}</b><br />{e.role}</span>
								<span className="whitespace-nowrap opacity-80">{e.startDate} – {e.endDate}</span>
							</button>
						</li>
					))}
				</ul>
			);
		if (id.startsWith("e:")) {
			const e = experiences.find((x) => x.slug === id.slice(2))!;
			return (
				<>
					<div className="mb-4 flex items-center gap-3">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src={e.thumbnail} alt={e.employer} className="h-14 w-14 border border-(--desk-ink) bg-white object-contain" />
						<div>
							<p className={`${deskPixel.className} text-2xl leading-none`}>{e.role}</p>
							<p className="opacity-70">{e.employer} · {e.startDate} – {e.endDate}</p>
						</div>
					</div>
					<Md>{e.content.trim() || e.summary}</Md>
				</>
			);
		}
		if (id === "personal")
			return (
				<div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
					{personal.map((h) => (
						<button key={h.slug} onClick={() => open(`h:${h.slug}`, `${h.slug}.md`, 520)} className="group flex flex-col items-center gap-1 p-1 text-center text-xs">
							<Thumb src={h.thumbnail} />
							<span className="group-hover:bg-(--desk-accent) group-hover:text-white">{h.name}</span>
						</button>
					))}
				</div>
			);
		if (id.startsWith("h:")) {
			const h = personal.find((x) => x.slug === id.slice(2))!;
			return (
				<>
					<Md>{h.content.trim()}</Md>
					{h.pictures.length > 0 && <Gallery pictures={[h.thumbnail, ...h.pictures].filter(Boolean)} alt={h.name} />}
				</>
			);
		}
		if (id === "archive") return <ArchiveLogin />;
		return (
			<div className="space-y-3">
				<p>Send me a message:</p>
				{contactInfo.map((c) => (
					<a key={c.name} href={c.link} className="flex items-center gap-2 underline hover:bg-(--desk-accent) hover:text-white">
						<c.icon className="h-5 w-5" aria-hidden /> {c.name}: {c.value}
					</a>
				))}
			</div>
		);
	};

	const desktop: { id: string; label: string; src?: string; pixel?: keyof typeof PIXEL; onOpen: () => void }[] = [
		{ id: "about", label: "About me", src: NavLinks.home.icon, onOpen: () => open("about", "about_me.txt", 520) },
		{ id: "projects", label: "Projects", src: NavLinks.projects.icon, onOpen: () => open("projects", "C:\\Projects", 600) },
		{ id: "experience", label: "Experience", pixel: "chip", onOpen: () => open("experience", "C:\\Experience", 620) },
		{ id: "personal", label: "Personal", src: NavLinks.personal.icon, onOpen: () => open("personal", "C:\\Personal", 520) },
		{ id: "resume", label: "Resume.pdf", pixel: "pdf", onOpen: () => window.open(resume, "_blank", "noopener") },
		{ id: "contact", label: "Contact", src: NavLinks.contact.icon, onOpen: () => open("contact", "contact.exe", 420) },
	];

	return (
		<main className={`${deskMono.className} relative h-dvh overflow-hidden bg-(--desk-bg) text-(--desk-ink) [background-image:radial-gradient(#ffffff14_1px,transparent_1px)] [background-size:4px_4px]`}>
			<h1 className="sr-only text-white">{NAME}, {ROLE}</h1>
			{/* Without JavaScript the desktop can't open windows: show a plain list instead */}
			<noscript>
				<style>{"#desk-boot{display:none}"}</style>
				<div className="absolute inset-x-2 top-12 z-[600] max-h-[85dvh] overflow-y-auto border-2 border-(--desk-ink) bg-(--desk-window) p-4">
					<p className="font-semibold">{NAME}</p>
					<p className="mb-3">{about}</p>
					<ul className="list-disc pl-5">
						{projects.map((p) => (
							<li key={p.slug}><a className="underline" href={`/projects/${p.slug}/`}>{p.name}</a></li>
						))}
						<li><a className="underline" href={resume}>Resume (PDF)</a></li>
					</ul>
				</div>
			</noscript>
			{!booted && (
				<button id="desk-boot" onClick={skipBoot} aria-label="Skip start-up" className={`${deskPixel.className} absolute inset-0 z-[500] block bg-black p-8 text-left text-2xl leading-tight text-[#9cff9c]`}>
					<span className="desk-boot block">PunOS BIOS v1.0</span>
					<span className="desk-boot block [animation-delay:.3s]">Checking memory… 640K OK</span>
					<span className="desk-boot block [animation-delay:.6s]">Loading EEEBot drivers… OK</span>
					<span className="desk-boot block [animation-delay:.9s]">Mounting /projects… {projects.length} found</span>
					<span className="desk-boot block [animation-delay:1.2s]">Starting desktop_<span className="animate-pulse">█</span></span>
				</button>
			)}

			{/* Menu bar */}
			<div className="absolute inset-x-0 top-0 z-[400] flex h-9 items-center justify-between border-b-2 border-(--desk-ink) bg-(--desk-window) px-3 text-sm">
				<span className="flex items-center gap-2 font-semibold">
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src={NavLinks.logo.icon} alt="" className="desk-logo h-6 w-6" /> PunOS
				</span>
				<span className="hidden gap-2 md:flex">
					{wins.map((w) => (
						<button key={w.id} onClick={() => focus(w.id)} className="border border-(--desk-ink) px-2 hover:bg-(--desk-accent) hover:text-white">{w.title}</button>
					))}
				</span>
				<span className="flex items-center gap-2">
					<ThemeToggle />
					{/* Hidden: the classic site, behind a password */}
					<button onClick={() => open("archive", "archive.lock", 360)} aria-label="Archive"
						className="grid h-7 w-7 place-items-center opacity-15 transition-opacity hover:opacity-70 focus-visible:opacity-100">
						<svg viewBox="0 0 24 24" className="h-5 w-5">{PIXEL.lock}</svg>
					</button>
					<span className="tabular-nums">{clock}</span>
				</span>
			</div>

			{/* Wallpaper wordmark */}
			<div aria-hidden className={`${deskPixel.className} pointer-events-none absolute bottom-10 right-8 hidden text-right leading-[0.8] text-white/25 md:block`}>
				<div className="text-[9rem]">PunOS</div>
				<div className="text-3xl">{ROLE}</div>
			</div>

			{/* Desktop icons */}
			<div className="absolute left-3 top-14 grid grid-cols-3 gap-x-2 gap-y-3 md:grid-cols-1">
				{desktop.map((d) => (
					<button key={d.id} onClick={d.onOpen} className="group flex w-24 flex-col items-center gap-1 text-center text-xs text-white">
						<AppIcon src={d.src} pixel={d.pixel} />
						<span className="px-1 [text-shadow:1px_1px_0_#000] group-hover:bg-(--desk-accent) group-focus-visible:bg-(--desk-accent)">{d.label}</span>
					</button>
				))}
			</div>

			{/* Windows */}
			{wins.map((w) => (
				<section key={w.id} onPointerDown={() => focus(w.id)} aria-label={w.title}
					style={{ zIndex: w.z, "--x": `${w.x}px`, "--y": `${w.y}px`, "--w": `${w.w}px` } as React.CSSProperties}
					className="desk-pop absolute inset-x-2 bottom-4 top-[15.5rem] flex flex-col border-2 border-(--desk-ink) bg-(--desk-window) shadow-[6px_6px_0_var(--desk-line)] md:inset-auto md:left-(--x) md:top-(--y) md:max-h-[72vh] md:w-(--w)">
					<header
						onPointerDown={(e) => {
							if (window.innerWidth < 768 || (e.target as HTMLElement).closest("button")) return;
							const sx = e.clientX - w.x, sy = e.clientY - w.y;
							const el = e.currentTarget;
							el.setPointerCapture(e.pointerId);
							const mv = (ev: PointerEvent) => moveTo(w.id, Math.max(-200, ev.clientX - sx), Math.max(36, ev.clientY - sy));
							const up = () => (el.removeEventListener("pointermove", mv), el.removeEventListener("pointerup", up));
							el.addEventListener("pointermove", mv);
							el.addEventListener("pointerup", up);
						}}
						className={`${deskPixel.className} flex h-8 shrink-0 cursor-grab items-center justify-between bg-(--desk-accent) px-2 text-xl text-white active:cursor-grabbing [background-image:repeating-linear-gradient(0deg,#ffffff22_0_1px,transparent_1px_3px)]`}>
						<span className="truncate">{w.title}</span>
						<button onClick={() => close(w.id)} aria-label={`Close ${w.title}`} className="grid h-6 w-6 place-items-center border border-white bg-(--desk-window) text-base leading-none text-(--desk-ink) hover:bg-[#d94a3a] hover:text-white">×</button>
					</header>
					<div className="overflow-y-auto p-4 text-[15px] leading-relaxed">{body(w.id)}</div>
				</section>
			))}
		</main>
	);
}

function Gallery({ pictures, alt }: { pictures: string[]; alt: string }) {
	return (
		<div className="mt-4 grid grid-cols-2 gap-2">
			{pictures.map((src, i) => (
				// eslint-disable-next-line @next/next/no-img-element
				<img key={src} src={src} alt={`${alt}, photo ${i + 1}`} loading="lazy" className="aspect-square w-full border border-(--desk-ink) object-cover" />
			))}
		</div>
	);
}
