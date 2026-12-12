import jobsData from '../../data/career/jobs.json';

export type JobStatus = 'active' | 'inactive';

export interface JobPosition {
    id: string;
    slug: string;
    title: string;
    status: JobStatus;
    department: string;
    type: string;
    location: 'Work from Office' | 'Work from Home' | string;
    shift?: string;
    description: string;
    experience: string;
    requirements: string[];
    skills?: string[];
    responsibilities: string[];
    benefits: string[];
    postedDate: string;
    seniority: string;
}

export const jobPositions: JobPosition[] = jobsData as JobPosition[];

export const activeJobPositions: JobPosition[] = jobPositions.filter(
    (job) => job.status !== 'inactive'
);

export const pastJobPositions: JobPosition[] = jobPositions.filter(
    (job) => job.status === 'inactive'
);
