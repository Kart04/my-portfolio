"use client";
import ParticleBackground from '@/components/ParticleBackground';
import { experience } from '@/data/experience';

export default function Experience() {
  return (
    <main className="relative min-h-screen">
      <ParticleBackground />

      <div className="relative z-10 max-w-4xl mx-auto px-4 pt-24 pb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-10">Experience</h1>

        <ol className="relative border-l-2 border-red-600/40 ml-2 space-y-10">
          {experience.map((role) => (
            <li key={role.company + role.dates} className="pl-6 md:pl-8">
              <span className="absolute -left-[9px] mt-2 w-4 h-4 rounded-full bg-red-600 ring-4 ring-black" />
              <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl text-white">
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1 mb-4">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold">{role.title}</h2>
                    <p className="text-red-400">{role.company}</p>
                  </div>
                  <p className="text-gray-400 text-sm md:text-base whitespace-nowrap">{role.dates}</p>
                </div>
                <ul className="space-y-3 mb-5">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-3 text-gray-200">
                      <span className="mt-2 w-2 h-2 shrink-0 bg-red-600 rounded-full" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {role.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-red-600/20 text-red-400 px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
