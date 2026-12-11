"use client";
// PROTOTYPE variant "Studio" (after dennissnellenberg.com): huge type, an index of work where the
// picture follows the cursor, a magnetic round button, a dark closing band.
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { studioSans } from "./fonts";
import { EMAIL, LINKS, NAME, ROLE, projectTags, type ProtoData } from "./data";

function Magnetic({ children, href, className }: { children: ReactNode; href: string; className: string }) {
	const ref = useRef<HTMLAnchorElement>(null);
	const move = (e: React.PointerEvent) => {
		const el = ref.current!;
		const r = el.getBoundingClientRect();
		const x = (e.clientX - r.left - r.width / 2) * 0.35;
		const y = (e.clientY - r.top - r.height / 2) * 0.35;
		el.style.transform = `translate(${x}px, ${y}px)`;
	};
	const reset = () => (ref.current!.style.transform = "");
	return (
		<a ref={ref} href={href} onPointerMove={move} onPointerLeave={reset}
			className={`grid place-items-center rounded-full transition-[transform,background-color] duration-300 ease-out ${className}`}>
			{children}
		</a>
	);
}

export default function Studio({ about, projects, experiences, resume }: ProtoData) {
	const [hover, setHover] = useState<number | null>(null);
	const preview = useRef<HTMLDivElement>(null);
	const target = useRef({ x: 0, y: 0 });
	const ordered = [...projects].sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99));

	// The preview eases toward the cursor every frame.
	useEffect(() => {
		let frame = 0;
		const pos = { x: 0, y: 0 };
		const onMove = (e: PointerEvent) => (target.current = { x: e.clientX, y: e.clientY });
		const tick = () => {
			pos.x += (target.current.x - pos.x) * 0.15;
			pos.y += (target.current.y - pos.y) * 0.15;
			if (preview.current) preview.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
			frame = requestAnimationFrame(tick);
		};
		window.addEventListener("pointermove", onMove);
		frame = requestAnimationFrame(tick);
		return () => {
			window.removeEventListener("pointermove", onMove);
			cancelAnimationFrame(frame);
		};
	}, []);

	return (
		<div className={`${studioSans.className} bg-[#f4f3f0] text-[#1c1d20]`}>
			<header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-[5vw] py-8 text-[15px]">
				<span className="font-medium">© Built by Pun</span>
				<nav className="flex gap-8">
					{["Work", "About", "Contact"].map((l) => (
						<a key={l} href={`#studio-${l.toLowerCase()}`} className="proto-underline">{l}</a>
					))}
				</nav>
			</header>

			{/* Hero */}
			<section className="relative flex min-h-dvh flex-col justify-end overflow-hidden px-[5vw] pb-[8vh]">
				<div className="proto-enter mb-auto mt-[16vh] grid md:mt-[22vh] gap-8 md:grid-cols-[1fr_auto] md:items-end">
					<p className="max-w-md text-xl leading-snug md:text-2xl">
						{ROLE}.<br />
						<span className="text-[#1c1d20]/55">Robots, circuits and machine learning. Last summer at Shell.</span>
					</p>
					{/* SLOT: headshot, portrait 4:5, put it in public/profile/ */}
					<div className="grid aspect-[4/5] w-32 place-items-center rounded-2xl border border-dashed border-[#1c1d20]/30 text-center text-sm text-[#1c1d20]/50 md:w-60">
						Headshot<br />goes here
					</div>
				</div>
				<h1 className="proto-enter proto-enter-late mt-12 text-[13.5vw] md:whitespace-nowrap md:text-[10.2vw] font-medium leading-[0.85] tracking-[-0.04em]">
					Pun Phanasomburna
				</h1>
			</section>

			{/* About statement */}
			<section id="studio-about" className="grid gap-12 px-[5vw] py-[18vh] md:grid-cols-[2fr_1fr]">
				<p className="text-3xl leading-[1.25] md:text-[2.6rem]">{about.split(". ").slice(0, 2).join(". ")}.</p>
				<div className="flex flex-col items-start gap-10 md:items-end">
					<p className="max-w-xs text-lg text-[#1c1d20]/60">Python and C++, ESP32 and KiCad, TensorFlow and a soldering iron.</p>
					<Magnetic href={resume} className="h-40 w-40 bg-[#1c1d20] text-white hover:bg-[#e5531a]">Résumé</Magnetic>
				</div>
			</section>

			{/* Work index */}
			<section id="studio-work" className="px-[5vw] pb-[16vh]">
				<div className="mb-6 flex justify-between text-sm uppercase tracking-widest text-[#1c1d20]/50">
					<span>Work</span><span className="hidden md:block">Field</span>
				</div>
				<ul onPointerLeave={() => setHover(null)}>
					{ordered.map((p, i) => (
						<li key={p.slug}>
							<Link href={`/projects/${p.slug}`} onPointerEnter={(e) => { target.current = { x: e.clientX, y: e.clientY }; setHover(i); }}
								className="group flex items-center justify-between gap-6 border-t border-[#1c1d20]/15 py-10 transition-colors last:border-b md:py-12">
								<span className="text-3xl transition-[transform,opacity] duration-300 group-hover:translate-x-4 md:text-6xl md:group-hover:opacity-60">
									{p.name.replace(": Y1 CW", "")}
								</span>
								<span className="shrink-0 text-[#1c1d20]/60 md:text-lg">{projectTags[p.slug] ?? "Project"}</span>
							</Link>
						</li>
					))}
				</ul>
				{/* The picture that follows the pointer (desktop only) */}
				<div ref={preview} aria-hidden className="pointer-events-none fixed left-0 top-0 z-20 hidden md:block">
					<div className={`h-[300px] w-[400px] overflow-hidden rounded-lg bg-[#d9d6cf] transition-[scale,opacity] duration-300 ${hover === null ? "scale-0 opacity-0" : "scale-100 opacity-100"}`}>
						{ordered.map((p, i) =>
							p.thumbnail ? (
								// eslint-disable-next-line @next/next/no-img-element
								<img key={p.slug} src={p.thumbnail} alt="" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${hover === i ? "opacity-100" : "opacity-0"}`} />
							) : (
								<div key={p.slug} className={`absolute inset-0 grid place-items-center text-sm text-[#1c1d20]/50 ${hover === i ? "opacity-100" : "opacity-0"}`}>Photo to come</div>
							),
						)}
					</div>
				</div>
			</section>

			{/* Experience */}
			<section className="px-[5vw] pb-[16vh]">
				<div className="mb-6 text-sm uppercase tracking-widest text-[#1c1d20]/50">Experience</div>
				{experiences.map((e) => (
					<div key={e.role} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-[#1c1d20]/15 py-7 md:grid-cols-[1fr_1fr_auto] md:items-baseline">
						<span className="text-2xl md:text-3xl">{e.employer}</span>
						<span className="order-3 col-span-2 text-[#1c1d20]/60 md:order-none md:col-span-1">{e.role}</span>
						<span className="text-[#1c1d20]/60 tabular-nums">{e.startDate} – {e.endDate}</span>
					</div>
				))}
			</section>

			{/* Contact band */}
			<footer id="studio-contact" className="rounded-t-[3rem] bg-[#141517] px-[5vw] pb-24 pt-[16vh] text-white">
				<h2 className="max-w-4xl text-[11vw] font-medium leading-[0.9] tracking-[-0.03em] md:text-[7vw]">Let’s build something together</h2>
				<div className="relative my-16 h-px bg-white/20">
					<Magnetic href={`mailto:${EMAIL}`} className="absolute right-[8%] top-1/2 h-36 w-36 -translate-y-1/2 bg-[#e5531a] hover:bg-[#c8440f] md:h-44 md:w-44">Get in touch</Magnetic>
				</div>
				<div className="flex flex-wrap gap-3">
					<a href={`mailto:${EMAIL}`} className="rounded-full border border-white/25 px-6 py-4 transition-colors hover:bg-white hover:text-black">{EMAIL}</a>
					<a href={LINKS.linkedin} className="rounded-full border border-white/25 px-6 py-4 transition-colors hover:bg-white hover:text-black">LinkedIn</a>
					<a href={LINKS.github} className="rounded-full border border-white/25 px-6 py-4 transition-colors hover:bg-white hover:text-black">GitHub</a>
				</div>
				<p className="mt-20 text-sm text-white/50">{NAME} · Nottingham, UK</p>
			</footer>
		</div>
	);
}
