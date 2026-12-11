// Home page: the Desk OS. The original home page lives at /classic, behind the hidden archive icon.
import MyProfile from "@/lib/profile";
import { getAllProjects } from "@/lib/projects";
import { GetExperiences } from "@/lib/getExperience";
import { getPersonalEntries } from "@/lib/personal";
import Desk from "@/app/ui/desk/desk";
import "@/app/ui/desk/desk.css";

export default async function Page() {
	const [profile, projects, experiences, personal] = await Promise.all([
		MyProfile(),
		getAllProjects(),
		GetExperiences(Infinity),
		getPersonalEntries(),
	]);
	return <Desk about={profile.about.trim()} resume={profile.resume} projects={projects} experiences={experiences} personal={personal} />;
}
