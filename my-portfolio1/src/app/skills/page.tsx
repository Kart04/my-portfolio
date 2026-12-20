"use client";
import ParticleBackground from '@/components/ParticleBackground';
import { FaMicrochip, FaCode, FaLayerGroup } from 'react-icons/fa';

const skillGroups = [
  {
    category: 'Embedded & Hardware',
    icon: FaMicrochip,
    items: ['C', 'Python', 'Verilog', 'RISC-V / ARM assembly', 'Arduino', 'Raspberry Pi', 'FPGA', 'UART', 'PCB design', 'Embedded systems', 'Circuit design'],
  },
  {
    category: 'Software & Validation',
    icon: FaCode,
    items: ['VB.NET (.NET)', 'Java', 'C++', 'C#', 'SQL', 'Git', 'Oracle', 'MySQL', 'JavaScript', 'React', 'Next.js'],
  },
  {
    category: 'Other',
    icon: FaLayerGroup,
    items: ['Computer networking', 'Operating systems', 'Cloud computing', 'Penetration testing', '3D modelling (CAD)'],
  },
];

export default function Skills() {
  return (
    <main className="relative min-h-screen">
      <ParticleBackground />

      <div className="relative z-10 max-w-5xl mx-auto px-4 pt-24 pb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-10">My Skills</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillGroups.map(({ category, icon: Icon, items }) => (
            <div key={category} className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <Icon className="text-red-600" size={24} aria-hidden="true" />
                <h2 className="text-2xl font-bold text-red-600">{category}</h2>
              </div>
              <ul className="flex flex-wrap gap-3">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="text-white bg-white/5 border border-red-600/40 px-4 py-2 rounded-full"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
