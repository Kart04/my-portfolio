"use client";
import Image from 'next/image';
import Link from 'next/link';
import ParticleBackground from '@/components/ParticleBackground';
import { FaLinkedin, FaGithub, FaFileDownload } from 'react-icons/fa';
import { asset } from '@/lib/asset';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <ParticleBackground />
      
      <div className="relative z-10 flex flex-col-reverse lg:flex-row min-h-screen px-4 lg:px-10 pt-24 pb-12 lg:py-0 gap-10 lg:gap-0">
        <div className="flex flex-col justify-center w-full lg:w-1/2">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Hi,<br />
            I&apos;m <span className="text-red-600">Rajasekaran Karthik</span><br />
            NUS Computer Engineer
          </h1>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="bg-red-600 text-white font-medium py-3 px-8 rounded-md hover:bg-red-700 transition duration-300">
              Contact
            </Link>
            <a
              href={asset('/Rajasekaran_Karthik_Resume.pdf')}
              download
              className="inline-flex items-center gap-2 border border-red-600 text-white font-medium py-3 px-6 rounded-md hover:bg-red-600 transition duration-300"
            >
              <FaFileDownload aria-hidden="true" />
              Download Resume
            </a>
          </div>
          
          <div className="flex mt-12 space-x-6">
            <a href="https://linkedin.com/in/rajasekaran-karthik-contact" target="_blank" rel="noopener noreferrer" 
               className="text-white hover:text-red-600 transition duration-300">
              <FaLinkedin size={28} />
            </a>
            <a href="https://github.com/Kart04" target="_blank" rel="noopener noreferrer"
               className="text-white hover:text-red-600 transition duration-300">
              <FaGithub size={28} />
            </a>
            
          </div>
        </div>
        
        <div className="flex items-center justify-center w-full lg:w-1/2">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[500px] lg:h-[500px] rounded-3xl overflow-hidden">
            <Image 
              src={asset('/profile.jpg')} 
              alt="Rajasekaran Karthik" 
              fill
              style={{objectFit: "cover"}}
              className="rounded-3xl"
              priority
            />
          </div>
        </div>
      </div>
    </main>
  );
}
