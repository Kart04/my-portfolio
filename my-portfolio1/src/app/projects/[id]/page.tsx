import Link from 'next/link';
import { notFound } from 'next/navigation';
import ParticleBackground from '@/components/ParticleBackground';
import ProjectImage from '@/components/ProjectImage';
import { getProject, projects } from '@/data/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.slug }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const project = getProject(params.id);
  return { title: project ? `${project.title} | Rajasekaran Karthik` : 'Project not found' };
}

export default function ProjectDetails({ params }: { params: { id: string } }) {
  const project = getProject(params.id);
  if (!project) notFound();

  return (
    <main className="relative min-h-screen">
      <ParticleBackground />

      <div className="relative z-10 max-w-4xl mx-auto px-4 pt-24 pb-12">
        <Link href="/projects" className="text-red-500 hover:text-red-400 font-medium">
          ← Back to Projects
        </Link>

        <p className="text-red-400 mt-6">{project.context}</p>
        <h1 className="text-3xl md:text-5xl font-bold text-white mt-1 mb-8">{project.title}</h1>

        <div className="bg-black/30 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl">
          <div className="relative h-56 md:h-96 w-full">
            <ProjectImage project={project} priority />
          </div>
          <div className="p-6 md:p-10 text-white">
            <p className="text-lg text-gray-200 mb-8">{project.summary}</p>

            <h2 className="text-2xl font-bold text-red-600 mb-4">What I did</h2>
            <ul className="space-y-3 mb-8">
              {project.highlights.map((point) => (
                <li key={point} className="flex gap-3 text-gray-200">
                  <span className="mt-2 w-2 h-2 shrink-0 bg-red-600 rounded-full" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-bold text-red-600 mb-4">Technologies</h2>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="text-sm bg-red-600/20 text-red-400 px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
