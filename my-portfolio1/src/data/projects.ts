export type Project = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  highlights: string[];
  tags: string[];
  /** Photo in public/projects/. Leave out to show a placeholder. */
  image?: string;
};

export const projects: Project[] = [
  {
    slug: 'riscv-cpu',
    title: '5-Stage Pipelined RISC-V CPU on FPGA',
    context: 'NUS CG3207',
    summary:
      'A pipelined RISC-V processor written in Verilog and running at 50 MHz on a Nexys 4 FPGA.',
    highlights: [
      'Built a 5-stage pipeline with a hazard unit handling forwarding, stalls and flushes.',
      'Added multiply/divide, CSRs and a timer interrupt.',
      'Ran our CRC-32 test 1.91x faster than a nop-padded version of the same program.',
    ],
    tags: ['Verilog', 'RISC-V', 'FPGA', 'Nexys 4', 'Computer Architecture'],
  },
  {
    slug: 'search-and-rescue-robot',
    title: 'Tele-Operated Search-and-Rescue Robot',
    context: 'NUS CG2111A',
    summary:
      'A remotely driven robot that maps its surroundings with LiDAR and completes a simulated search-and-rescue course.',
    highlights: [
      'Mapped the area around the robot with LiDAR and drove it remotely from our computer through the course.',
      'Programmed the Arduino in C to read sensors and exchange readings and commands with a Raspberry Pi over UART serial.',
    ],
    tags: ['C', 'Arduino', 'Raspberry Pi', 'LiDAR', 'UART'],
    image: '/projects/p3.jpg',
  },
  {
    slug: '5g-surveillance-ev',
    title: '5G-Enabled Autonomous Surveillance Electric Vehicle',
    context: 'Singapore Polytechnic capstone project',
    summary:
      'An electric vehicle that patrols the SP campus on its own, reads licence plates and alerts security to illegal parking.',
    highlights: [
      'Wrote the Python motor control using LiDAR data so the vehicle could patrol SP on its own.',
      'Streamed video that reads licence plates and alerts security to illegal parking.',
      'Added sensors for battery level, battery temperature and faults, shown on a live dashboard of every vehicle on campus; a vehicle with a fault drove itself back to the engineering workshop.',
      'Took the electronics from a Raspberry Pi prototype to our own custom PCB.',
      'Won the SP Engineering Show Award.',
    ],
    tags: ['Python', 'LiDAR', 'Raspberry Pi', 'PCB Design', '5G'],
  },
  {
    slug: 'smart-vertical-farm',
    title: 'Smart Vertical Farm (5G AIoT)',
    context: 'Singapore Polytechnic, Assistant Technical Executive',
    summary:
      "A connected vertical farm whose sensor readings stream live to a dashboard on Singapore's DECADA IoT platform.",
    highlights: [
      "Wired sensors measuring the farm's temperature, current and surroundings to an Arduino, which packed the readings into JSON and sent them through an API to our dashboard.",
      "Programmed the system in Java and sent the same JSON data to Singapore's DECADA IoT platform, where we built a dashboard anyone could view from anywhere.",
    ],
    tags: ['Arduino', 'Java', 'IoT', 'REST API', 'DECADA'],
    image: '/projects/p1.jpg',
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
