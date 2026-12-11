import ClassicGate from "@/app/ui/desk/classic-gate";
import { mono } from '@/app/ui/fonts';
import PersonalHero from '@/app/ui/personal/personal-hero';
import VolleyballSection from '@/app/ui/personal/volleyball';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Personal',
    description: 'Volleyball and other things Pun does outside engineering.',
};

// Music, Video and CAD sections are hidden until they have real photos and text:
// see app/ui/personal/music.tsx, video.tsx, cad-design.tsx

export default async function Page() {
    return (
        <ClassicGate><main className={`${mono.className}`}>
            <PersonalHero section_id='Hero'/>
            <VolleyballSection section_id='volleyball'/>
        </main></ClassicGate>
    );
}