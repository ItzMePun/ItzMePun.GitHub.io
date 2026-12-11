// PROTOTYPE: the data every variant gets, loaded once on the server in app/page.tsx.
import type { ProjectProps } from "@/lib/props";
import type { Experience } from "@/lib/getExperience";

export type ProtoData = {
	about: string;
	resume: string;
	projects: ProjectProps[];
	experiences: Experience[];
	volleyball: string[];
};

// Guessed groupings for filters and labels. Pun to confirm or replace (could move to frontmatter as `tags:`).
export const projectTags: Record<string, string> = {
	"eeebot": "Robotics",
	"charging-trolley": "Hardware",
	"pulse-oximeter": "Hardware",
	"trash-to-treasure": "Hardware",
	"chula-ml-project": "Machine learning",
	"machine-learning": "Machine learning",
	"tetris-project": "Software",
	"bamboo-project": "Community",
	"beyond-cancer": "Community",
};

// Growth stage from how much is written, Maggie Appleton style: a short write-up is honest, not broken.
export type Stage = "Seedling" | "Budding" | "Evergreen";
export function stageOf(content: string): Stage {
	const length = content.trim().length;
	if (length < 400) return "Seedling";
	if (length < 2500) return "Budding";
	return "Evergreen";
}

export const NAME = "Pun Phanasomburna";
export const THAI_NAME = "ปัณณ์ พรรณสมบูรณ์";
export const ROLE = "Electronic & Computer Engineering student, University of Nottingham";
export const EMAIL = "PunPhanasomburna@gmail.com";
export const LINKS = {
	linkedin: "https://www.linkedin.com/in/pun-phanasomburna-87325a325/",
	github: "https://github.com/ItzMePun",
	instagram: "https://www.instagram.com/01_pun_10/",
};
