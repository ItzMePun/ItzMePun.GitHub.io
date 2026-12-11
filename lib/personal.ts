import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { existingPublicFile, normalizePictures, resolvePictures } from "@/lib/projects";

export type PersonalEntry = {
	slug: string;
	name: string;
	thumbnail: string;
	pictures: string[];
	content: string;
};

const HOBBIES_DIR = path.join(process.cwd(), "content", "personal", "hobbies");

// One entry per content/personal/hobbies/*.md, sorted by `order` in the frontmatter.
export async function getPersonalEntries(): Promise<PersonalEntry[]> {
	const files = (await fs.readdir(HOBBIES_DIR)).filter((file) => file.endsWith(".md"));
	const entries = await Promise.all(
		files.map(async (file) => {
			const { data, content } = matter(await fs.readFile(path.join(HOBBIES_DIR, file), "utf8"));
			const thumbnail = await existingPublicFile(String(data["thumbnail"] ?? ""));
			return {
				order: Number(data["order"]) || 99,
				entry: {
					slug: file.slice(0, -".md".length),
					name: String(data["name"]),
					thumbnail,
					pictures: await resolvePictures(normalizePictures(data["pictures"]), thumbnail),
					content,
				},
			};
		}),
	);
	return entries.sort((a, b) => a.order - b.order).map(({ entry }) => entry);
}
