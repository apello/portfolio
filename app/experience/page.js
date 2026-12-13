import Image from 'next/image';
import ProjectSection from '@/components/project-section';
import ExperienceProfile from '@/components/experience-profile';
import ExperienceContents from '@/components/experience-contents';

export const metadata = { title: 'Experiences' };

const roles = [
  { id: 'general-motors', logo: '/companies/General Motors.png', company: 'General Motors', title: 'Software Engineer', date: 'June 2026 – Present', place: 'Detroit, Michigan', points: ['Contributing to a display diagnostic initiative across infotainment, instrument cluster, and HUD systems, projected to reduce unnecessary display removals and generate millions in monthly warranty savings.', 'Engineering an AI-assisted development workflow using AI agents, MCP servers, Docker, and GitHub Actions to automate validation, pull requests, and CI/CD defect resolution.', 'Developing C++ firmware diagnostics with LG, Sharp, and Nippon Seiki across display drivers, touch controllers, backlighting, I²C communication, and power management.'] },
  { id: 'amazon-2025', logo: '/companies/Amazon_icon.png', company: 'Amazon', title: 'Software Development Engineer Intern', date: 'June – August 2025', place: 'Seattle, Washington', points: ['Increased Prime Video watch time by 27 minutes per exposed user during the test period by promoting international titles to regions with diaspora audiences.', 'Built Scala Spark pipelines processing 15 million records daily for Prime Video’s recommendation engine.', 'Partnered with two product managers on A/B tests across 300,000 users, informing five subsequent content promotion decisions.'] },
  { id: 'amazon-2024', logo: '/companies/Amazon_icon.png', company: 'Amazon', title: 'Software Development Engineer Intern', date: 'June – August 2024', place: 'Seattle, Washington', points: ['Increased Prime Video homepage personalization by 6% by filtering already-viewed pinned titles, verified with click-through rate.', 'Built a pipeline processing over 10 million titles daily using S3, Lambda, and DynamoDB.', 'Enabled real-time personalization with Kotlin logic that tracks impressions and suppresses repeats.'] },
  { id: 'jpmorgan-chase', logo: '/companies/JPMorgan Chase.jpg', company: 'JPMorgan Chase & Co.', title: 'Software Engineering Intern', date: 'June – December 2022', place: 'Columbus, Ohio', points: ['Co-engineered a React dashboard that centralized onboarding resources and reduced team onboarding time by 20%.', 'Shipped weekly iterations in response to feedback from mentors and new hires.', 'Earned Best Intern Project after presenting the dashboard to team leadership.'] },
];
const projects = [
  { id: 'carematch', name: 'CareMatch', stack: 'TypeScript · PostgreSQL · Supabase', description: 'A caregiver-patient matching engine built to help make the right match when it matters.', githubUrl: 'https://www.google.com/', githubPlaceholder: true, projectUrl: 'https://www.google.com/', projectPlaceholder: true, details: [{ lead: 'Ranks caregivers', text: ' by qualifications, distance, schedule, and preferences.' }, { lead: 'Applied in an initial pilot', text: ' to speed up reassignment after call-offs and reduce coverage gaps.' }] },
  { id: 'go-lunch', name: 'Go Lunch!', stack: 'TypeScript · React · Next.js · Spring Boot', description: 'An inventory management platform for a local food program supporting over 100,000 meals annually across more than 15 sites.', githubUrl: 'https://www.google.com/', githubPlaceholder: true, projectUrl: 'https://www.google.com/', projectPlaceholder: true, details: [{ lead: 'Co-built inventory search, document uploads, and administrative workflows', text: ' to replace spreadsheet tracking.' }, { lead: 'Gathered requirements and shaped workflows', text: ' by volunteering onsite and working directly with program administrators.' }] },
];

export default function Experience() {
  const contents = [
    { id: 'work', label: 'Work experience', children: roles.map(role => ({ id: role.id, label: role.company === 'Amazon' ? `${role.company} (${role.id.slice(-4)})` : role.company })) },
    { id: 'projects', label: 'Selected projects', children: projects.map(project => ({ id: project.id, label: project.name })) },
    { id: 'education', label: 'Education & leadership', children: [{ id: 'ohio-state', label: 'The Ohio State University' }, { id: 'minorities-in-technology', label: 'Minorities in Technology' }] },
    { id: 'tools', label: 'Tools & technologies' },
  ];

  return <div className="experience-layout">
    <div className="page-intro"><h1>Experiences</h1></div>
    <ExperienceContents sections={contents} />
    <aside className="experience-profile-panel" aria-label="About Abdirahman"><ExperienceProfile /></aside>
    <div className="experience-body">
    <section className="experience-section" id="work"><div className="section-heading"><h2>Work experience</h2></div><div className="roles">{roles.map(role => <article className="role" id={role.id} key={role.id}><div className="role-header"><div className="role-company"><Image src={role.logo || '/portrait.png'} alt="" width={40} height={40} className="role-logo" /><div><h3>{role.company}</h3><p className="role-title">{role.title}</p></div></div><div className="role-meta"><time>{role.date}</time><span>{role.place}</span></div></div><ul>{role.points.map(point => <li key={point}>{point}</li>)}</ul></article>)}</div></section>
    <section className="experience-section" id="projects"><div className="section-heading"><h2>Selected projects</h2></div><div className="projects">{projects.map(project => <ProjectSection key={project.name} project={project} />)}</div></section>
    <section className="experience-section" id="education"><div className="section-heading"><h2>Education & leadership</h2></div><div className="role" id="ohio-state"><div className="role-meta"><span>May 2026</span><span>Columbus, Ohio</span></div><div className="role-company"><Image src="/companies/TheOhioStateUniversity-logo.png" alt="" width={40} height={40} className="role-logo" /><div><h3>The Ohio State University</h3><p className="role-title">B.S. Computer Science</p><p>University Honors · Trustees Scholarship</p></div></div></div><div className="role" id="minorities-in-technology"><div className="role-meta"><span>August 2024 – May 2026</span></div><div><h3>Minorities in Technology at Ohio State</h3><p className="role-title">Workshop Coordinator & Co-Founder</p><ul><li>Led data structures and algorithms workshops for more than 20 students.</li><li>Expanded reach to more than 500 students across three universities through corporate partnerships with FactSet and JPMorgan Chase.</li></ul></div></div></section>
    <section className="experience-section" id="tools"><h2>Tools & technologies</h2><p className="skills">C++ · Java · Kotlin · Scala · Python · TypeScript · JavaScript · SQL · Linux · Docker · Spark · AWS · PostgreSQL · React · Next.js · Spring Boot · Git</p></section>
    </div>
  </div>;
}
