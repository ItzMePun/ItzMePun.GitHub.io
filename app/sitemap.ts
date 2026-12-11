import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getProjectSlugs } from "@/lib/projects";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const pages = ["", "/projects", "/experience", "/personal"];
	const projects = (await getProjectSlugs()).map((slug) => `/projects/${slug}`);
	return [...pages, ...projects].map((page) => ({ url: `${SITE_URL}${page}/` }));
}
