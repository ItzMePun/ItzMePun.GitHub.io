import fs from "node:fs/promises";
import path from "node:path";
import matter from 'gray-matter';

export interface Experience {
    slug: string;
    role: string;
    employer: string;
    startDate: string;
    endDate: string;
    summary: string;
    thumbnail: string;
    content: string;
}

function formatDate(dateString: string): string {
    if (dateString === 'current') return 'Current';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { year: 'numeric', month: 'short' });
}

function sortKey(endDate: string): number {
    return endDate === 'current' ? Date.now() : new Date(endDate).getTime();
}

export async function GetExperiences(limit = 3): Promise<Experience[]> {
    const experiencePath = path.join(process.cwd(), "content", "profile", "experience");

    try {
        const files = await fs.readdir(experiencePath);

        const experiences = await Promise.all(
            files
                .filter(file => file.endsWith('.md'))
                .map(async (file) => {
                    const fileContent = await fs.readFile(path.join(experiencePath, file), 'utf8');
                    const { data, content } = matter(fileContent);
                    // gray-matter turns unquoted YAML dates into Date objects
                    const start = data['startDate'] instanceof Date ? data['startDate'].toISOString() : String(data['startDate']);
                    const end = data['endDate'] instanceof Date ? data['endDate'].toISOString() : String(data['endDate']);

                    return {
                        experience: {
                            slug: file.slice(0, -'.md'.length),
                            role: String(data['role']),
                            employer: String(data['employer']),
                            summary: String(data['summary']),
                            thumbnail: String(data['thumbnail']),
                            startDate: formatDate(start),
                            endDate: formatDate(end),
                            content,
                        },
                        sortDate: sortKey(end),
                    };
                })
        );

        // Newest end date first
        return experiences
            .sort((a, b) => b.sortDate - a.sortDate)
            .slice(0, limit)
            .map(({ experience }) => experience);
    } catch (error) {
        console.error('Error reading experiences:', error);
        return [];
    }
}
