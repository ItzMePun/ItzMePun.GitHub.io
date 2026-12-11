"use client";
// PROTOTYPE variant "Plain" (after leerob.com and solar.lowtechmagazine.com): one narrow column of text,
// dithered-looking pictures, and the page tells you how much it weighs.
import Link from "next/link";
import { useEffect, useState } from "react";
import { plainMono } from "./fonts";
import { EMAIL, LINKS, NAME, ROLE, projectTags, type ProtoData } from "./data";

export default function Plain({ about, projects, experiences, resume }: ProtoData) {
	const [weight, setWeight] = useState<string>("…");
	useEffect(() => {
		const measure = () => {
			const entries = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
			const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
			const bytes = entries.reduce((s, e) => s + (e.transferSize || e.encodedBodySize || 0), nav?.transferSize ?? 0);
			setWeight(`${(bytes / 1024).toFixed(0)} KB`);
		};
		const t = setTimeout(measure, 1500);
		return () => clearTimeout(t);
	}, []);

	return (
		<div className={`${plainMono.className} min-h-dvh bg-[#f7f5ef] text-[15px] leading-7 text-[#1b1b1b]`}>
			<main className="proto-enter mx-auto max-w-[620px] px-5 pb-32 pt-20">
				<h1 className="font-semibold">{NAME}</h1>
				<p className="text-[#1b1b1b]/60">{ROLE}</p>

				<p className="mt-8">{about}</p>
				<p className="mt-4">
					Right now: back at Nottingham after a summer interning at Shell. Looking for 2027 internships.{" "}
					<a className="plain-link" href={resume}>Résumé (PDF)</a>.
				</p>

				<h2 className="mt-14 font-semibold">Work</h2>
				<ul className="mt-3">
					{experiences.map((e) => (
						<li key={e.role} className="flex flex-col border-b border-dashed border-[#1b1b1b]/20 py-2 sm:flex-row sm:gap-4">
							<span className="shrink-0 whitespace-nowrap text-[#1b1b1b]/55 tabular-nums sm:w-48">{e.startDate}–{e.endDate}</span>
							<span>{e.role}, {e.employer}</span>
						</li>
					))}
				</ul>

				<h2 className="mt-14 font-semibold">Projects</h2>
				<ul className="mt-3 space-y-8">
					{projects.map((p) => (
						<li key={p.slug} className="grid grid-cols-[96px_1fr] gap-4">
							{p.thumbnail ? (
								// eslint-disable-next-line @next/next/no-img-element
								<img src={p.thumbnail} alt="" loading="lazy" className="plain-dither aspect-square w-24 object-cover" />
							) : (
								<span className="grid aspect-square w-24 place-items-center border border-dashed border-[#1b1b1b]/30 text-xs text-[#1b1b1b]/40">no photo</span>
							)}
							<div>
								<Link className="plain-link" href={`/projects/${p.slug}`}>{p.name}</Link>
								<span className="text-[#1b1b1b]/50"> · {projectTags[p.slug]}</span>
								<p className="line-clamp-2 text-[#1b1b1b]/70">{p.summary}</p>
							</div>
						</li>
					))}
				</ul>

				<h2 className="mt-14 font-semibold">Elsewhere</h2>
				<p className="mt-3 flex flex-wrap gap-x-6">
					<a className="plain-link" href={`mailto:${EMAIL}`}>email</a>
					<a className="plain-link" href={LINKS.linkedin}>linkedin</a>
					<a className="plain-link" href={LINKS.github}>github</a>
				</p>

				<footer className="mt-20 border-t border-[#1b1b1b]/20 pt-4 text-sm text-[#1b1b1b]/55">
					This page weighed {weight} on the way to you. No tracking, no cookies.
				</footer>
			</main>
		</div>
	);
}
