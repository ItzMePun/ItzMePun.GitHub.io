// The original home page, kept behind the hidden archive icon on the Desk OS (see app/ui/desk/archive.ts).
import type { Metadata } from "next";
import { mono } from '@/app/ui/fonts';
import LandingPageHeroSection from "@/app/ui/landing_page/landing-page-hero-section";
import AboutMeSection from "@/app/ui/landing_page/about-me-section";
import ExperienceSection from "@/app/ui/landing_page/experience-section";
import FeaturedProjectsSection from '@/app/ui/landing_page/featured-projects-section';
import SkillsSection from '@/app/ui/landing_page/skills-section';
import ContactMeSection from '@/app/ui/landing_page/contact-me-section';
import ClassicGate from "@/app/ui/desk/classic-gate";

export const metadata: Metadata = {
	title: "Classic",
	robots: { index: false, follow: false },
};

export default async function Page() {
	return (
	<ClassicGate>
		<main className={`${mono.className} max-w-screen no-scrollbar`}>
			<LandingPageHeroSection section_id='hero'/>
			<AboutMeSection section_id='about'/>
			<ExperienceSection section_id='experience'/>
			<FeaturedProjectsSection section_id="featured-projects"/>
			<SkillsSection section_id='skills'/>
			<ContactMeSection section_id="contact"/>
		</main>
	</ClassicGate>
	);
}
