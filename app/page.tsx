// PROTOTYPE branch: the home page renders one of several design directions, picked with ?variant=
// (see app/ui/prototype/switcher.tsx). "current" is the live home page, unchanged.
import fs from "node:fs/promises";
import path from "node:path";
import { mono } from '@/app/ui/fonts';
import NavBar from "@/app/ui/nav/navbar";
import LandingPageHeroSection from "@/app/ui/landing_page/landing-page-hero-section";
import AboutMeSection from "@/app/ui/landing_page/about-me-section";
import ExperienceSection from "@/app/ui/landing_page/experience-section";
import FeaturedProjectsSection from '@/app/ui/landing_page/featured-projects-section';
import SkillsSection from '@/app/ui/landing_page/skills-section';
import ContactMeSection from '@/app/ui/landing_page/contact-me-section';
import PrototypeSwitcher from "@/app/ui/prototype/switcher";
import "@/app/ui/prototype/prototype.css";
import MyProfile from "@/lib/profile";
import { getAllProjects } from "@/lib/projects";
import { GetExperiences } from "@/lib/getExperience";

export default async function Page() {
	const [profile, projects, experiences, volleyballFiles] = await Promise.all([
		MyProfile(),
		getAllProjects(),
		GetExperiences(Infinity),
		fs.readdir(path.join(process.cwd(), "public", "personal", "volleyball")),
	]);

	const current = (
		<>
			<NavBar />
			<main className={`${mono.className} max-w-screen no-scrollbar`}>
				<LandingPageHeroSection section_id='hero'/>
				<AboutMeSection section_id='about'/>
				<ExperienceSection section_id='experience'/>
				<FeaturedProjectsSection section_id="featured-projects"/>
				<SkillsSection section_id='skills'/>
				<ContactMeSection section_id="contact"/>
			</main>
		</>
	);

	return (
		<PrototypeSwitcher
			current={current}
			data={{
				about: profile.about.trim(),
				resume: profile.resume,
				projects,
				experiences,
				volleyball: volleyballFiles.filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).map((f) => `/personal/volleyball/${f}`),
			}}
		/>
	);
}
