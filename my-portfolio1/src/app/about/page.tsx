"use client";
import ParticleBackground from '@/components/ParticleBackground';

const education = [
  {
    school: 'National University of Singapore (NUS)',
    dates: 'Aug 2024 – May 2027',
    degree: 'Bachelor of Engineering in Computer Engineering (Second Class Honours)',
    awards: ['NUSxHalt Semi-Finalist, Case Challenge 2025'],
  },
  {
    school: 'Singapore Polytechnic (SP)',
    dates: 'Apr 2019 – May 2022',
    degree: 'Diploma in Aerospace Electronics, GPA 3.9/4.0',
    awards: [
      'Diploma with Merit',
      'Lee Hsien Loong Interactive Digital Media Smart Nation Award 2022',
      'SINDA Excellence Award 2022',
      'SP Engineering Show Award: 5G-Enabled Autonomous Surveillance Electric Vehicle',
    ],
  },
];

export default function About() {
  return (
    <main className="relative min-h-screen">
      <ParticleBackground />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 pt-24 pb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-10">About Me</h1>
        
        <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 md:p-10 text-white shadow-xl">
          <p className="text-lg mb-6">
            I am currently pursuing a Bachelor's Degree in Computer Engineering at the National University of Singapore. 
            Driven by a deep passion for science and technology, I am dedicated to expanding my expertise and creating 
            innovative solutions that bridge software and hardware. I enjoy working on hardware projects such as robotics, 
            embedded systems, and semiconductor design, and I'm especially interested in developing integrated solutions 
            that address real-world challenges by leveraging both programming and hardware capabilities.
          </p>
          
          <h2 className="text-2xl font-bold text-red-600 mt-8 mb-4">Education</h2>
          <div className="space-y-6">
            {education.map((school) => (
              <div key={school.school}>
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1">
                  <h3 className="text-xl font-semibold">{school.school}</h3>
                  <p className="text-gray-400 text-sm md:text-base whitespace-nowrap">{school.dates}</p>
                </div>
                <p className="text-gray-300 italic mb-2">{school.degree}</p>
                <ul className="space-y-1">
                  {school.awards.map((award) => (
                    <li key={award} className="flex items-center space-x-2">
                      <span className="w-2 h-2 shrink-0 bg-red-600 rounded-full"></span>
                      <span>{award}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
