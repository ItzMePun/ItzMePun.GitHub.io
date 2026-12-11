import ClassicGate from "@/app/ui/desk/classic-gate";
import type { Metadata } from "next";
import { mono } from "@/app/ui/fonts";
import { GetExperiences } from "@/lib/getExperience";
import Image from "next/image";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export const metadata: Metadata = {
    title: "Experience",
    description: "Internships and roles held by Pun Phanasomburna.",
};

export default async function Page() {
    const allExperiences = await GetExperiences(Infinity);

    return (
        <ClassicGate><main className= {`
        ${mono.className}
        w-full
        no-scrollbar
    `}>

    <section
    className = {`
        w-full
        h-screen
        p-20 pt-20
        bg-light-color-2
        flex
        items-center
    `}>
        <h1 className="text-5xl" >
            See my professional experiences and the companies I&apos;ve worked for
        </h1>
    </section>

    <section className = {`
        bg-light-color-1
        p-6 sm:p-15 md:p-25
        w-full
        overflow-hidden
    `}>
        <div className={`
            grid
            grid-cols-1
            gap-10
            w-full
        `}>
            {allExperiences.map((experience) => (
                <article key={`${experience.employer}-${experience.role}`} className={`
                    flex flex-col
                    w-full
                    bg-light-color-2
                    rounded-3xl
                    border-2
                    overflow-hidden
                `}>
                    <div className={`
                        text-xs
                        border-b-2
                        px-4 py-2
                    `}>
                        {experience.startDate} - {experience.endDate}
                    </div>
                    <div className = {`
                        flex flex-col sm:flex-row
                        p-4
                        gap-4
                    `}>
                        <div className = {`
                            w-24 sm:w-40
                            shrink-0
                            aspect-square
                            border-2 rounded-3xl
                            overflow-hidden
                            relative
                            bg-white
                        `}>
                            <Image
                                src={ experience.thumbnail }
                                alt={ experience.employer }
                                fill
                                className = "object-contain"
                            />
                        </div>
                        <div className={`
                            w-full
                            flex flex-col
                            gap-1
                        `}>
                            <h2 className="text-xl">{experience.role}</h2>
                            <p className="text-sm opacity-80">{experience.employer}</p>
                            <div className="markdown-body text-sm [&_h2]:text-base [&_h2]:pt-2">
                                <Markdown remarkPlugins={[remarkGfm]}>
                                    {experience.content}
                                </Markdown>
                            </div>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    </section>
    </main></ClassicGate>
    );
}
