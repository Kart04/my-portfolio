"use client";
import ParticleBackground from '@/components/ParticleBackground';
import ProjectImage from '@/components/ProjectImage';
import Link from 'next/link';
import { projects } from '@/data/projects';

export default function Projects() {
  return (
    <main className="relative min-h-screen">
      <ParticleBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-24 pb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-10">My Projects</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col bg-black/30 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl transition-transform duration-300 hover:scale-[1.02]"
            >
              <div className="relative h-48 w-full">
                <ProjectImage project={project} />
              </div>
              <div className="flex flex-col flex-1 p-6">
                <p className="text-sm text-red-400 mb-1">{project.context}</p>
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.summary}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-red-600/20 text-red-400 px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-auto text-red-500 group-hover:text-red-400 font-medium">View Details →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
