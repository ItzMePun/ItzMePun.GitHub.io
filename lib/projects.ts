import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { ProjectProps } from "@/lib/props";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");
const PUBLIC_DIR = path.join(process.cwd(), "public");
const PROJECT_SUFFIX = ".project.md";
const IMAGE_EXTENSIONS = /\.(png|jpe?g|webp|gif|svg|avif)$/i;

export function normalizePictures(pictures: unknown): string[] {
	if (Array.isArray(pictures)) {
		return pictures.map((item) => String(item)).filter(Boolean);
	}

	if (typeof pictures === "string") {
		return pictures
			.split(",")
			.map((item) => item.trim())
			.filter(Boolean);
	}

	return [];
}

// An entry ending in "/" is a folder in public/: list its images (except the thumbnail).
export async function resolvePictures(entries: string[], thumbnail: string): Promise<string[]> {
	const resolved = await Promise.all(
		entries.map(async (entry) => {
			if (!entry.endsWith("/")) return [entry];
			try {
				const files = await fs.readdir(path.join(PUBLIC_DIR, entry));
				return files
					.filter((file) => IMAGE_EXTENSIONS.test(file))
					.sort()
					.map((file) => `${entry}${file}`);
			} catch {
				return [];
			}
		})
	);
	return resolved.flat().filter((picture) => picture !== thumbnail);
}

// Returns the path if the file exists in public/, else "" (so pages can skip the image).
export async function existingPublicFile(publicPath: string): Promise<string> {
	if (!publicPath) return "";
	try {
		await fs.access(path.join(PUBLIC_DIR, publicPath));
		return publicPath;
	} catch {
		return "";
	}
}

async function readProject(slug: string): Promise<ProjectProps> {
	const fileContent = await fs.readFile(path.join(PROJECTS_DIR, `${slug}${PROJECT_SUFFIX}`), "utf8");
	const { data, content } = matter(fileContent);
	const thumbnail = await existingPublicFile(String(data["thumbnail"] ?? ""));
	const featured = Number(data["featured"]);

	return {
		slug,
		name: String(data["name"]),
		thumbnail,
		summary: String(data["summary"]),
		pictures: await resolvePictures(normalizePictures(data["pictures"]), thumbnail),
		featured: Number.isFinite(featured) && featured > 0 ? featured : undefined,
		content,
	};
}

export async function getProjectSlugs(): Promise<string[]> {
	const files = await fs.readdir(PROJECTS_DIR);
	return files
		.filter((file) => file.endsWith(PROJECT_SUFFIX))
		.map((file) => file.slice(0, -PROJECT_SUFFIX.length));
}

export async function getProjectByName(slug: string): Promise<ProjectProps | null> {
	try {
		return await readProject(slug);
	} catch (error) {
		console.error(`Error reading project: ${slug}`, error);
		return null;
	}
}

export async function getAllProjects(): Promise<ProjectProps[]> {
	try {
		const slugs = await getProjectSlugs();
		return await Promise.all(slugs.map(readProject));
	} catch (error) {
		console.error("Error reading projects:", error);
		return [];
	}
}

// Projects with `featured: <n>` in their frontmatter, in that order.
export async function getFeaturedProjects(): Promise<ProjectProps[]> {
	const projects = await getAllProjects();
	return projects
		.filter((project) => project.featured !== undefined)
		.sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));
}
