import MyProfile from '@/lib/profile';
import Link from 'next/link';
import Image from 'next/image';
import { NavLinks } from '@/lib/links';
import { ArrowRightIcon } from '@heroicons/react/24/solid';
import { SectionProps } from '@/lib/props';


export default async function AboutMeSection({section_id, section_className}: SectionProps) {
    const profile = await MyProfile();
    return (
        <section id={section_id} className={`
            bg-light-color-2
            w-full 
            flex flex-col
            justify-around 
            px-10 py-10
            md:px-25
            pt-[calc(var(--navbar-height)+2rem)]
            gap-15 md:gap-5
            ${section_className}
        `}>
            <div className={`
                flex
                justify-between
                w-fit
                flex-col md:flex-row
                items-center
                gap-15 md:gap-0
            `}>
                {/* Who am i? */}
                <header className={`
                    w-full md:w-[55%]
                    flex flex-col
                    gap-5
                    p-0 md:p-5
                `}>
                    <h2 className="text-5xl">About me</h2>
                    <p>{profile.about}</p>
                </header>
                
                {/* Link to resume */}
                <div className={`
                    flex
                    w-[80%] md:w-[30%]
                    items-center
                    justify-center
                `}>
                    <Link
                        key='Resume'
                        href={profile.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`
                            w-[60%]
                            aspect-[8.5/11.7]
                            bg-amber-50
                            rotate-12
                            shadow-[20px_18px_0px_rgba(0,0,0,0.3)]

                            flex flex-col
                            items-center
                            pt-[20%]
                        `}
                    >
                        <p className="text-center">My<br/>Resume</p>
                    </Link>
                </div>
            </div>
            <div className={`
                flex
                flex-col sm:flex-row
                justify-start
                items-center
                gap-5
                pl-[5%]
            `}>
                <p>less professional things about me</p>
                <ArrowRightIcon className='w-10 rotate-90 sm:rotate-0'/>
                <Link
                    key={NavLinks.personal.name}
                    href={NavLinks.personal.href}
                    className="w-50 sm:w-auto sm:h-30"
                >
                    <Image 
                        src={NavLinks.personal.icon}
                        alt={NavLinks.personal.name}
                        width={60}
                        height={60}
                        className='justify-self-end w-full h-auto sm:w-auto sm:h-full aspect-square rotate-10'
                    />
                </Link>
            </div>
        </section>
    );
}
