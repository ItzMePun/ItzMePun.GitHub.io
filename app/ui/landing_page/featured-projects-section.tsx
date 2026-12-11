
import ProjectThumbnail from "@/app/ui/projects_page/project-thumbnail";
import { ArrowRightIcon } from '@heroicons/react/24/solid';
import { NavLinks } from "@/lib/links";
import Link from 'next/link';
import Image from 'next/image';
import { SectionProps } from "@/lib/props";
import { getFeaturedProjects } from "@/lib/projects";

export default async function FeaturedProjectsSection({section_id, section_className}: SectionProps) {
    // Pick featured projects with `featured: <n>` in content/projects/*.project.md
    const featured_projects = await getFeaturedProjects();

    return (
        <section
            id={section_id}
            className={`
                bg-light-color-1
                w-full 
                flex flex-col
                justify-around 
                px-10 md:px-25
                py-25
                gap-15
                ${section_className ?? ''}
            `}
        >
            <h2 className="text-4xl flex justify-around">Featured Projects</h2>
            <div className={`
                flex justify-between 
                flex-col md:flex-row
                gap-10 md:gap-0
                items-center
            `}>
                {featured_projects.map((project) => (
                    <ProjectThumbnail
                        key={project.slug}
                        slug={project.slug}
                        project={project}
                        className="w-[80%] md:w-[32.5%]"
                    />
                ))}
            </div>
            <div className={`
                flex justify-center items-center
                flex-col
                sm:flex-row
                gap-[3%]
            `}>
                <p className="">See all my projects here</p>
                <ArrowRightIcon className="h-7 aspect-square hidden sm:block"/>
                <Link
                    key={NavLinks.projects.name}
                    href={NavLinks.projects.href}
                >
                    <Image 
                        src={NavLinks.projects.icon}
                        alt={NavLinks.projects.name}
                        width={100}
                        height={100}
                        className="w-full aspect-square sm:w-40"
                    />
                </Link>
            </div>
        </section>
    );
}
