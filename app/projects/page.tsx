import ClassicGate from "@/app/ui/desk/classic-gate";
import type { Metadata } from "next";
import { mono } from "@/app/ui/fonts";
import { getAllProjects } from "@/lib/projects";
import ProjectThumbnail from "@/app/ui/projects_page/project-thumbnail";

export const metadata: Metadata = {
    title: "Projects",
    description: "Engineering, software and community projects by Pun Phanasomburna.",
};

export default async function Page() {
    const projects = await getAllProjects();

    return (
    <ClassicGate><main className={`
        ${mono.className}
        w-full
        no-scrollbar
    `}>

        <section
            className={`
                w-full
                h-screen
                
                p-20 pt-20
                bg-light-color-2
                flex
                items-center
            `}
        >
            <h1 className="text-5xl">
                Scroll down to see the list of projects I&apos;ve completed so far
            </h1>
        </section>

        <section className={`
            bg-light-color-1
            p-15 sm:p-25
            grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
            w-full
            gap-4
            overflow-hidden
        `}>
            {projects.map((project) => (
                <ProjectThumbnail 
                    key={project.slug}
                    slug={project.slug}
                    project={project}
                    className=""
                />
            ))}
        </section>

    </main></ClassicGate>
    );
}
