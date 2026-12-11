"use client";
// PROTOTYPE variant "Garden" (after maggieappleton.com, andymatuschak.org, joshwcomeau.com):
// a warm notebook. Projects are notes with a growth stage; opening one slides in a stacked pane,
// and links inside a pane stack another pane beside it.
import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { gardenBody, gardenSerif } from "./fonts";
import { EMAIL, LINKS, THAI_NAME, projectTags, stageOf, type ProtoData, type Stage } from "./data";

const STAGE_ICON: Record<Stage, string> = {
	Seedling: "M12 20v-7m0 0c0-3-2-5-6-5 0 3 2 5 6 5Zm0-2c0-3 2-6 6-6 0 3-2 6-6 6Z",
	Budding: "M12 21v-8m0 0c-3 0-5-2-5-5 3 0 5 2 5 5Zm0 0c3 0 5-2 5-5-3 0-5 2-5 5Zm0-5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
	Evergreen: "M12 3 6 11h3l-4 6h5v4h4v-4h5l-4-6h3Z",
};
function StageMark({ stage }: { stage: Stage }) {
	return (
		<span className="inline-flex items-center gap-1 text-sm text-[#5d6b3a]">
			<svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d={STAGE_ICON[stage]} /></svg>
			{stage}
		</span>
	);
}

export default function Garden({ about, projects, experiences, resume }: ProtoData) {
	const [stack, setStack] = useState<string[]>([]);
	const [filter, setFilter] = useState<string>("All");
	const panes = useRef<HTMLDivElement>(null);
	const tags = ["All", ...new Set(Object.values(projectTags))];
	const shown = projects.filter((p) => filter === "All" || projectTags[p.slug] === filter);

	const open = (slug: string, from = -1) => setStack((s) => [...s.slice(0, from + 1), slug]);
	useEffect(() => {
		panes.current?.scrollTo({ left: panes.current.scrollWidth, behavior: "smooth" });
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && setStack((s) => s.slice(0, -1));
		window.addEventListener("keydown", onKey);
		document.body.style.overflow = stack.length ? "hidden" : "";
		return () => window.removeEventListener("keydown", onKey);
	}, [stack]);

	return (
		<div className={`${gardenBody.className} min-h-dvh bg-[#f5efe3] text-[#2b2925]`}>
			<header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
				<span className={`${gardenSerif.className} text-xl italic`}>Pun’s notebook</span>
				<nav className="flex gap-6 text-[17px]">
					<a className="proto-squiggle" href="#garden-notes">Notes</a>
					<a className="proto-squiggle" href="#garden-now">Now</a>
					<a className="proto-squiggle" href={resume}>Résumé</a>
				</nav>
			</header>

			{/* Hero */}
			<section className="proto-enter mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-12 md:grid-cols-[1.4fr_1fr] md:pt-24">
				<div>
					<p className="mb-4 text-[#9a5b3c]" lang="th">{THAI_NAME}</p>
					<h1 className={`${gardenSerif.className} text-5xl leading-[1.05] md:text-7xl`}>
						Hi, I’m Pun. I build things that <em className="text-[#b6532f]">move</em>, <em className="text-[#b6532f]">sense</em> and <em className="text-[#b6532f]">learn</em>.
					</h1>
					<p className="mt-8 max-w-xl text-xl leading-relaxed text-[#2b2925]/75">{about.split(". ").slice(0, 2).join(". ")}.</p>
				</div>
				{/* SLOT: headshot or a hand-drawn self portrait, square */}
				<div className="relative mx-auto aspect-square w-64 md:w-full md:max-w-sm">
					<div className="absolute inset-0 rotate-3 rounded-[2rem] bg-[#e7d9bf]" />
					<div className="absolute inset-0 grid place-items-center rounded-[2rem] border-2 border-dashed border-[#2b2925]/25 bg-[#fbf7ef] text-center text-[#2b2925]/50">
						Headshot or<br />illustration
					</div>
				</div>
			</section>

			{/* Notes */}
			<section id="garden-notes" className="mx-auto max-w-6xl px-6 pb-28">
				<div className="mb-8 flex flex-wrap items-end justify-between gap-4">
					<h2 className={`${gardenSerif.className} text-4xl`}>The garden</h2>
					<div className="flex flex-wrap gap-2">
						{tags.map((t) => (
							<button key={t} onClick={() => setFilter(t)}
								className={`rounded-full border px-4 py-1.5 text-[15px] transition-colors ${filter === t ? "border-[#2b2925] bg-[#2b2925] text-[#f5efe3]" : "border-[#2b2925]/20 hover:border-[#2b2925]/60"}`}>
								{t}
							</button>
						))}
					</div>
				</div>
				<div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
					{shown.map((p) => (
						<button key={p.slug} onClick={() => open(p.slug)}
							className="proto-spring mb-6 block w-full break-inside-avoid rounded-2xl bg-[#fbf7ef] p-5 text-left shadow-[0_1px_0_#2b292514,0_8px_24px_-12px_#2b292540] ring-1 ring-[#2b2925]/8">
							{p.thumbnail && (
								// eslint-disable-next-line @next/next/no-img-element
								<img src={p.thumbnail} alt="" className="mb-4 aspect-[4/3] w-full rounded-xl object-cover" />
							)}
							<div className="mb-2 flex items-center justify-between">
								<StageMark stage={stageOf(p.content)} />
								<span className="text-sm text-[#2b2925]/50">{projectTags[p.slug]}</span>
							</div>
							<h3 className={`${gardenSerif.className} text-2xl leading-tight`}>{p.name}</h3>
							<p className="mt-2 line-clamp-3 text-[#2b2925]/70">{p.summary}</p>
						</button>
					))}
				</div>
			</section>

			{/* Now */}
			<section id="garden-now" className="mx-auto max-w-6xl px-6 pb-28">
				<h2 className={`${gardenSerif.className} mb-8 text-4xl`}>Where I’ve been</h2>
				<ol className="relative ml-3 border-l-2 border-dotted border-[#2b2925]/25">
					{experiences.map((e) => (
						<li key={e.role} className="relative mb-10 pl-8">
							<span className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-[#b6532f] bg-[#f5efe3]" />
							<p className="text-sm uppercase tracking-wider text-[#2b2925]/50">{e.startDate} – {e.endDate}</p>
							<p className={`${gardenSerif.className} text-2xl`}>{e.role} <span className="italic text-[#2b2925]/60">at {e.employer}</span></p>
							<p className="text-[#2b2925]/70">{e.summary}</p>
						</li>
					))}
				</ol>
			</section>

			<footer className="border-t border-[#2b2925]/10 bg-[#efe6d4]">
				<div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-14 pb-24">
					<p className={`${gardenSerif.className} text-3xl`}>Say hello <span className="inline-block origin-[70%_70%] hover:animate-[proto-wave_0.6s_ease-in-out_2]">👋</span></p>
					<div className="flex flex-wrap gap-6 text-lg">
						<a className="proto-squiggle" href={`mailto:${EMAIL}`}>Email</a>
						<a className="proto-squiggle" href={LINKS.linkedin}>LinkedIn</a>
						<a className="proto-squiggle" href={LINKS.github}>GitHub</a>
					</div>
				</div>
			</footer>

			{/* Stacked panes */}
			{stack.length > 0 && (
				<div className="fixed inset-0 z-50 flex bg-[#2b2925]/30 backdrop-blur-[2px]" onClick={() => setStack([])}>
					<div ref={panes} className="ml-auto flex h-full max-w-full overflow-x-auto" onClick={(e) => e.stopPropagation()}>
						{stack.map((slug, i) => {
							const p = projects.find((x) => x.slug === slug)!;
							const others = projects.filter((x) => x.slug !== slug);
							const sameTag = others.filter((x) => projectTags[x.slug] === projectTags[slug]);
							const related = sameTag.length ? sameTag : others.slice(0, 3);
							return (
								<article key={`${slug}-${i}`}
									className="proto-pane relative h-full w-[min(620px,100vw)] shrink-0 overflow-y-auto border-l border-[#2b2925]/15 bg-[#fbf7ef] px-8 pb-24 pt-6 shadow-[-12px_0_30px_-20px_#0005]">
									<div className="mb-6 flex items-center justify-between">
										<StageMark stage={stageOf(p.content)} />
										<button onClick={() => setStack((s) => s.slice(0, i))} aria-label="Close note" className="grid h-9 w-9 place-items-center rounded-full hover:bg-[#2b2925]/10">✕</button>
									</div>
									<h2 className={`${gardenSerif.className} mb-4 text-4xl leading-tight`}>{p.name}</h2>
									{p.thumbnail && (
										// eslint-disable-next-line @next/next/no-img-element
										<img src={p.thumbnail} alt={p.name} className="mb-6 w-full rounded-xl" />
									)}
									<div className="markdown-body proto-prose">
										<Markdown remarkPlugins={[remarkGfm]}>{p.content.trim() || p.summary}</Markdown>
									</div>
									{stageOf(p.content) === "Seedling" && (
										<p className="mt-6 rounded-xl bg-[#e9efd9] p-4 text-[#5d6b3a]">This note is a seedling: the full write-up is still growing.</p>
									)}
									{related.length > 0 && (
										<div className="mt-10 border-t border-[#2b2925]/10 pt-6">
											<p className="mb-3 text-sm uppercase tracking-wider text-[#2b2925]/50">Related notes</p>
											{related.map((r) => (
												<button key={r.slug} onClick={() => open(r.slug, i)} className="proto-squiggle mr-4 text-left text-lg">{r.name}</button>
											))}
										</div>
									)}
								</article>
							);
						})}
					</div>
				</div>
			)}
		</div>
	);
}
