import Image from 'next/image';
import { FaMicrochip } from 'react-icons/fa';
import type { Project } from '@/data/projects';
import { asset } from '@/lib/asset';

// Shows the project's photo, or a neutral placeholder until one is added.
export default function ProjectImage({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.image) {
    return <Image src={asset(project.image)} alt={project.title} fill style={{ objectFit: 'cover' }} priority={priority} />;
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-red-900/40 via-black/60 to-gray-900">
      <FaMicrochip className="text-red-600/70" size={56} aria-hidden="true" />
    </div>
  );
}
