"use client";
// PROTOTYPE variant "Desk OS" (after henryheffernan.com, lynnandtonic.com, jesse-zhou.com):
// the site is a small retro operating system. Today it is flat 2D; the same OS could later sit on the
// monitor of a 3D desk scene (that step needs a 3D model, see the thread).
import { useEffect, useRef, useState, type ReactNode } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { deskPixel, plainMono } from "./fonts";
import { EMAIL, LINKS, NAME, ROLE, projectTags, type ProtoData } from "./data";

type Win = { id: string; title: string; x: number; y: number; z: number; w: number };

const ICONS = {
	folder: <path d="M3 7h7l2 2h9v10H3Z" fill="#f2c14e" stroke="#1d1d1d" strokeWidth="1.2" />,
	doc: <><path d="M6 3h9l4 4v14H6Z" fill="#fff" stroke="#1d1d1d" strokeWidth="1.2" /><path d="M9 11h7M9 14h7M9 17h5" stroke="#1d1d1d" /></>,
	pdf: <><path d="M6 3h9l4 4v14H6Z" fill="#fff" stroke="#1d1d1d" strokeWidth="1.2" /><rect x="8" y="12" width="9" height="5" fill="#d94a3a" /></>,
	mail: <><rect x="3" y="6" width="18" height="13" fill="#fff" stroke="#1d1d1d" strokeWidth="1.2" /><path d="m3 6 9 7 9-7" fill="none" stroke="#1d1d1d" strokeWidth="1.2" /></>,
	photo: <><rect x="3" y="5" width="18" height="14" fill="#9ed0e6" stroke="#1d1d1d" strokeWidth="1.2" /><path d="m3 17 6-6 5 5 3-3 4 4" fill="#5d9c59" stroke="#1d1d1d" strokeWidth="1.2" /></>,
	chip: <><rect x="6" y="6" width="12" height="12" fill="#2f4f4f" stroke="#1d1d1d" strokeWidth="1.2" /><path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" stroke="#1d1d1d" /></>,
};
const Icon = ({ k }: { k: keyof typeof ICONS }) => <svg viewBox="0 0 24 24" className="h-11 w-11 drop-shadow-[2px_2px_0_#0004]">{ICONS[k]}</svg>;

export default function Desk({ about, projects, experiences, resume, volleyball }: ProtoData) {
	const [booted, setBooted] = useState(false);
	const [wins, setWins] = useState<Win[]>([]);
	const [clock, setClock] = useState("");
	const top = useRef(10);

	useEffect(() => {
		const t = setTimeout(() => setBooted(true), 1600);
		const tick = () => setClock(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
		tick();
		const c = setInterval(tick, 10_000);
		return () => (clearTimeout(t), clearInterval(c));
	}, []);

	const open = (id: string, title: string, w = 560) =>
		setWins((ws) => {
			top.current += 1;
			const existing = ws.find((x) => x.id === id);
			if (existing) return ws.map((x) => (x.id === id ? { ...x, z: top.current } : x));
			const n = ws.length;
			return [...ws, { id, title, w, x: 180 + (n % 5) * 70, y: 70 + (n % 5) * 48, z: top.current }];
		});
	const close = (id: string) => setWins((ws) => ws.filter((x) => x.id !== id));
	const focus = (id: string) => setWins((ws) => ws.map((x) => (x.id === id ? { ...x, z: ++top.current } : x)));
	const moveTo = (id: string, x: number, y: number) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, x, y } : w)));

	useEffect(() => {
		if (booted && wins.length === 0) open("about", "about_me.txt", 520);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [booted]);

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
							<span className="block h-16 w-16 overflow-hidden border border-[#1d1d1d] bg-[#ddd6c4] [image-rendering:pixelated] group-hover:outline group-hover:outline-2 group-hover:outline-[#1f5fbf]">
								{p.thumbnail && (
									// eslint-disable-next-line @next/next/no-img-element
									<img src={p.thumbnail} alt="" className="h-full w-full object-cover" />
								)}
							</span>
							<span className="group-hover:bg-[#1f5fbf] group-hover:text-white">{p.name.replace(": Y1 CW", "")}</span>
						</button>
					))}
				</div>
			);
		if (id.startsWith("p:")) {
			const p = projects.find((x) => x.slug === id.slice(2))!;
			return (
				<div className="markdown-body proto-prose-desk">
					<p className="mb-2 text-xs uppercase opacity-60">{projectTags[p.slug]}</p>
					{p.thumbnail && (
						// eslint-disable-next-line @next/next/no-img-element
						<img src={p.thumbnail} alt={p.name} className="mb-3 w-full border border-[#1d1d1d]" />
					)}
					<Markdown remarkPlugins={[remarkGfm]}>{p.content.trim() || `${p.summary}\n\n*Write-up coming soon.*`}</Markdown>
				</div>
			);
		}
		if (id === "experience")
			return (
				<table className="w-full text-left text-sm">
					<thead><tr className="border-b border-[#1d1d1d]"><th className="py-1">Where</th><th>Role</th><th>When</th></tr></thead>
					<tbody>
						{experiences.map((e) => (
							<tr key={e.role} className="border-b border-[#1d1d1d]/20 align-top hover:bg-[#1f5fbf] hover:text-white">
								<td className="py-2 pr-3">{e.employer}</td><td className="pr-3">{e.role}</td><td className="whitespace-nowrap">{e.startDate} – {e.endDate}</td>
							</tr>
						))}
					</tbody>
				</table>
			);
		if (id === "volleyball")
			return (
				<div className="grid grid-cols-2 gap-2">
					{volleyball.map((src) => (
						// eslint-disable-next-line @next/next/no-img-element
						<img key={src} src={src} alt="Volleyball" className="aspect-square w-full border border-[#1d1d1d] object-cover" />
					))}
				</div>
			);
		return (
			<div className="space-y-2">
				<p>Send me a message:</p>
				<a className="block underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>
				<a className="block underline" href={LINKS.linkedin}>LinkedIn</a>
				<a className="block underline" href={LINKS.github}>GitHub</a>
			</div>
		);
	};

	const desktop: [string, string, keyof typeof ICONS, () => void][] = [
		["about", "about_me.txt", "doc", () => open("about", "about_me.txt", 520)],
		["projects", "Projects", "folder", () => open("projects", "C:\\Projects", 600)],
		["experience", "Experience", "chip", () => open("experience", "experience.xls", 620)],
		["volleyball", "Volleyball", "photo", () => open("volleyball", "volleyball/", 480)],
		["resume", "Resume.pdf", "pdf", () => window.open(resume, "_blank")],
		["contact", "Contact", "mail", () => open("contact", "contact.exe", 380)],
	];

	return (
		<div className={`${plainMono.className} relative h-dvh overflow-hidden bg-[#2a6f6b] text-[#1d1d1d] [background-image:radial-gradient(#ffffff14_1px,transparent_1px)] [background-size:4px_4px]`}>
			{!booted && (
				<button onClick={() => setBooted(true)} className={`${deskPixel.className} absolute inset-0 z-[500] block bg-black p-8 text-left text-2xl leading-tight text-[#9cff9c]`}>
					<span className="proto-boot block">PunOS BIOS v1.0</span>
					<span className="proto-boot block [animation-delay:.3s]">Checking memory… 640K OK</span>
					<span className="proto-boot block [animation-delay:.6s]">Loading EEEBot drivers… OK</span>
					<span className="proto-boot block [animation-delay:.9s]">Mounting /projects… {projects.length} found</span>
					<span className="proto-boot block [animation-delay:1.2s]">Starting desktop_<span className="animate-pulse">█</span></span>
				</button>
			)}

			{/* Menu bar */}
			<div className="absolute inset-x-0 top-0 z-[400] flex h-9 items-center justify-between border-b-2 border-[#1d1d1d] bg-[#ece6d6] px-3 text-sm">
				<span className="font-semibold">◉ PunOS</span>
				<span className="hidden gap-2 md:flex">{wins.map((w) => (
					<button key={w.id} onClick={() => focus(w.id)} className="border border-[#1d1d1d] px-2 hover:bg-[#1f5fbf] hover:text-white">{w.title}</button>
				))}</span>
				<span className="tabular-nums">{clock}</span>
			</div>

			{/* Wallpaper wordmark */}
			<div aria-hidden className={`${deskPixel.className} pointer-events-none absolute bottom-20 right-8 hidden text-right leading-[0.8] text-white/25 md:block`}>
				<div className="text-[9rem]">PunOS</div>
				<div className="text-3xl">{ROLE}</div>
			</div>

			{/* Desktop icons */}
			<div className="absolute left-3 top-14 grid grid-cols-3 gap-x-2 gap-y-4 md:grid-cols-1">
				{desktop.map(([id, label, icon, onOpen]) => (
					<button key={id} onClick={onOpen} className="group flex w-24 flex-col items-center gap-1 text-center text-xs text-white">
						<Icon k={icon} />
						<span className="px-1 [text-shadow:1px_1px_0_#000] group-hover:bg-[#1f5fbf] group-focus-visible:bg-[#1f5fbf]">{label}</span>
					</button>
				))}
			</div>

			{/* Windows */}
			{wins.map((w) => (
				<section key={w.id} onPointerDown={() => focus(w.id)}
					style={{ zIndex: w.z, "--x": `${w.x}px`, "--y": `${w.y}px`, "--w": `${w.w}px` } as React.CSSProperties}
					className="proto-pop absolute inset-x-2 bottom-20 top-52 flex flex-col border-2 border-[#1d1d1d] bg-[#ece6d6] shadow-[6px_6px_0_#1d1d1d] md:inset-auto md:left-(--x) md:top-(--y) md:max-h-[72vh] md:w-(--w)">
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
						className={`${deskPixel.className} flex h-8 shrink-0 cursor-grab items-center justify-between bg-[#1f5fbf] px-2 text-xl text-white active:cursor-grabbing [background-image:repeating-linear-gradient(0deg,#ffffff22_0_1px,transparent_1px_3px)]`}>
						<span className="truncate">{w.title}</span>
						<button onClick={() => close(w.id)} aria-label={`Close ${w.title}`} className="grid h-6 w-6 place-items-center border border-white bg-[#ece6d6] text-base leading-none text-[#1d1d1d] hover:bg-[#d94a3a] hover:text-white">×</button>
					</header>
					<div className="overflow-y-auto p-4 text-[15px] leading-relaxed">{body(w.id)}</div>
				</section>
			))}
		</div>
	);
}
