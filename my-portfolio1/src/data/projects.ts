export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    id: 1,
    title: "5G Smart Farm Automation System",
    description:
      "Built a complete IoT solution using Raspberry Pi, Arduino, and custom PCB designs to automate lighting, climate control, and automation.",
    image: "/projects/p1.jpg",
    tags: ["IoT", "Embedded Systems", "PCB Design", "Python"],
  },
  {
    id: 2,
    title: "FPGA-Based Signal Processor",
    description:
      "Designed and implemented a digital signal processing system on FPGA for real-time audio filtering and analysis.",
    image: "/projects/pr2.jpg",
    tags: ["FPGA", "Verilog", "DSP", "Hardware Design"],
  },
  {
    id: 3,
    title: "Search And Rescue",
    description:
      "Developed a tele-operated robotic vehicle for simulated search-and-rescue missions, integrating sensors for environmental mapping, object identification, and collision-free navigation within strict time constraints.",
    image: "/projects/p3.jpg",
    tags: ["C", "ATMega2560", "UART", "Lidar", "TLS", "RPI"],
  },
];

export function getProject(id: string | number): Project | undefined {
  return projects.find((p) => String(p.id) === String(id));
}
