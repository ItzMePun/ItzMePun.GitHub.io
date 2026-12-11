
import Link from "next/link";
import { SectionProps } from "@/lib/props";
import { NavLinks } from "@/lib/links";

export default function LandingPageHeroSection({section_id, section_className}: SectionProps) {
    return (
        <section
            id={section_id}
            className={`
                bg-light-color-1
                h-dvh w-full
                flex justify-around
                px-9 py-7
                md:px-15
                pt-[calc(var(--navbar-height)+2rem)]
                ${section_className ?? ''}
        `}>

            {/* Left side - name and stuff */}
            <div className={`
                text-dark-color-1
                w-full md:w-[70%]
                flex flex-col justify-center
                gap-15
            `}>

                {/* Name Plate */}
                <h1 className="text-6xl flex flex-row md:flex-col gap-5 md:gap-0">
                    <span>Pun <span className="hidden md:inline-flex">Phanasomburna</span></span>
                    <span className="flex md:hidden" aria-hidden="true"> - </span>
                    <span lang="th">ปัณณ์ <span className="hidden md:inline-flex">พรรณสมบูรณ์</span></span>
                </h1>

                {/* Others */}
                <div className="text-2xl flex flex-col gap-10 py-5">

                    {/* Learn more */}
                    <div className="pl-10 -rotate-3">
                        <Link
                            href="/classic/#about"
                            className="block border bg-contrast-color w-fit px-3 py-2 rounded-lg transition-transform hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Learn more about me
                        </Link>
                    </div>

                    {/* Or projects */}
                    <div className="flex justify-end items-center rotate-[5deg] gap-4 pr-10">
                        <p>or my</p>
                        <Link
                            href={NavLinks.projects.href}
                            className="bg-contrast-color p-2 rounded-md transition-transform hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Projects
                        </Link>
                    </div>
                </div>
            </div>

            {/* Right side - Profile image */}
            <div className="hidden md:block">
                {/* red square */}
                <div className={`
                    w-40
                    h-40
                    bg-contrast-color
                    justify-self-end
                `} />

                {/* green circle */}
                <div className={`
                    w-15
                    h-15
                    bg-dark-color-1
                    rounded-full
                `} />

                {/* image circle */}
                <div className={`
                    w-60
                    h-60
                    rounded-full
                    bg-white/35
                    border
                    border-black/10
                    overflow-hidden
                `}>
                {/* Image */}
                {/* <img src="/me.jpg" alt="Pun" className="h-full w-full object-cover" /> */}
                </div>
            </div>
        </section>
    );
}
