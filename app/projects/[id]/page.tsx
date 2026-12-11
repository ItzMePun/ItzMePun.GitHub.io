import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { mono } from "@/app/ui/fonts";
import { getProjectByName, getProjectSlugs } from "@/lib/projects";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

type PageProps = { params: Promise<{ id: string }> };

export async function generateStaticParams(): Promise<Array<{ id: string }>> {
    const slugs = await getProjectSlugs();
    return slugs.map((id) => ({ id }));
}

export const dynamicParams = false;

export async function generateMetadata(props: PageProps): Promise<Metadata> {
    const { id } = await props.params;
    const project = await getProjectByName(id);
    if (!project) return {};
    return {
        title: project.name,
        description: project.summary,
        openGraph: { title: project.name, description: project.summary, images: project.thumbnail ? [project.thumbnail] : undefined },
    };
}

export default async function Page(props: PageProps) {
    const { id } = await props.params;
    const project = await getProjectByName(id);

    if (!project) {
        notFound();
    }

    const hasContent = project.content.trim().length > 0;

    return (
        <main
            className={`
                ${mono.className}
                flex flex-col
            `}
        >
            {project.thumbnail ? (
            <section className={`
                pt-20 w-full h-dvh
                bg-light-color-1
                flex
                items-center
                justify-center
                overflow-hidden
                relative
            `}>
                <Image
                    src={project.thumbnail}
                    alt={project.name}
                    fill
                    priority
                    className="object-contain"
                />
            </section>
            ) : null}
            <section className={`
                w-full
                px-[10%]
                py-[10%]
                ${project.thumbnail ? "" : "pt-[calc(var(--navbar-height)+3rem)]"}
                min-h-dvh
                bg-light-color-2
                flex flex-col
                gap-6
            `}>
                <Link
                    href="/projects"
                    className="w-fit underline underline-offset-4 hover:opacity-80"
                >
                    ← All projects
                </Link>
                <h1 className="text-4xl md:text-5xl font-bold">{project.name}</h1>
                {hasContent ? (
                    <div className="markdown-body">
                        <Markdown
                            remarkPlugins={[remarkGfm]}
                        >
                            {project.content}
                        </Markdown>
                    </div>
                ) : (
                    <p className="text-lg">
                        {project.summary}
                    </p>
                )}

                {project.pictures.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
                        {project.pictures.map((picture) => (
                            <a
                                key={picture}
                                href={picture}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative aspect-4/3 overflow-hidden rounded-xl bg-light-color-1 group"
                            >
                                <Image
                                    src={picture}
                                    alt={`${project.name} photo`}
                                    fill
                                    loading="lazy"
                                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                />
                            </a>
                        ))}
                    </div>
                ) : null}
            </section>
        </main>
    );
}
