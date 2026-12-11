import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StandaloneWindow from "@/app/ui/desk/standalone";
import { deskPixel } from "@/app/ui/desk/fonts";
import "@/app/ui/desk/desk.css";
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

    return (
        <StandaloneWindow title={`${project.slug}.md`} wide>
            <h1 className={`${deskPixel.className} mb-4 text-4xl leading-none`}>{project.name}</h1>
            {project.thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={project.thumbnail} alt={project.name} className="mb-4 w-full border border-[#1d1d1d]" />
            ) : null}
            <div className="markdown-body desk-prose">
                <Markdown remarkPlugins={[remarkGfm]}>{project.content.trim() || project.summary}</Markdown>
            </div>
            {project.pictures.length > 0 ? (
                <div className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-3">
                    {project.pictures.map((picture, i) => (
                        <a key={picture} href={picture} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden border border-[#1d1d1d]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={picture} alt={`${project.name}, photo ${i + 1}`} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                        </a>
                    ))}
                </div>
            ) : null}
        </StandaloneWindow>
    );
}
