// Structured résumé data for Sharath XP (the on-screen CV and the About Me window).
// Source: https://github.com/sharath-444/sharath-444.github.io

export const resume = {
  name: 'D V Sharath Chandra',
  nickname: 'Sharath',
  tagline: 'Cybersecurity Enthusiast | Aspiring Network Engineer | DevOps',
  location: 'Tumakuru, Karnataka, India - 572106',
  phone: '+91 8088348822 | +91 8660535418',
  github: 'https://github.com/Sharath-444',
  instagram: 'https://instagram.com/_sharath._.07',

  summary:
    'Aspiring DevOps and Networking enthusiast with hands-on experience in CI/CD pipelines, containerization, and ' +
    'networking fundamentals. Skilled in configuring VLANs, routing protocols, and secure remote access using SSH. ' +
    'Passionate about automation, cloud infrastructure, and network security. Seeking opportunities to apply DevOps ' +
    'and networking knowledge in real-world environments.',

  stats: [
    { n: '2', l: 'Certifications' },
    { n: '3', l: 'Featured Projects' },
    { n: '7+', l: 'Tools & Tech' },
    { n: '4', l: 'Languages' },
  ],

  experience: [],
  ventures: [],

  projects: [
    {
      title: 'CI/CD Pipeline for a Full-Stack Web Application',
      org: 'Docker · Jenkins · Kubernetes',
      location: 'DevOps',
      dates: 'Completed',
      bullets: [
        'Implemented a complete DevOps pipeline for a full-stack web application, automating the process from code integration to deployment and monitoring.',
        'Ensured faster, more reliable, and scalable software delivery with real-time system visibility and alerts.',
      ],
    },
    {
      title: 'Drone-Based Forest Fire Detection',
      org: 'Aerial Surveillance · Thermal & Infrared Sensing',
      location: 'DevOps',
      dates: 'Completed',
      bullets: [
        'Used aerial surveillance with high-resolution, thermal, and infrared sensors to detect fires quickly and monitor their spread.',
        'Delivered real-time data and GPS coordinates to command centers, enabling rapid, informed decisions and improved coordination with ground response teams.',
      ],
    },
    {
      title: 'Secure Remote Network Access (SSH)',
      org: 'Networking · SSH · RSA',
      location: 'Networking & Security',
      dates: 'Completed',
      bullets: [
        'Configured routers and switches for secure remote management using SSH.',
        'Generated RSA keys and domain configuration for encrypted login.',
        'Compared Telnet and SSH implementations for remote access security.',
      ],
    },
  ],

  earlier: [],

  education: [
    {
      title: 'B.E. in Artificial Intelligence & Data Science',
      org: 'Shridevi Institute of Engineering and Technology, Tumkur (VTU)',
      location: 'Tumakuru, Karnataka',
      dates: '2023 - 2027',
      note: 'CGPA: 8.0 | Year of Completion: 2027',
    },
    {
      title: 'Intermediate',
      org: 'Vighaan Pre-University College',
      location: 'Hospet, Karnataka',
      dates: '2021 - 2023',
    },
    {
      title: 'Secondary School',
      org: 'Little Flower English Medium School',
      location: 'Hospet, Karnataka',
      dates: '2011 - 2020',
    },
  ],

  certifications: [
    {
      title: 'Programming Fundamentals in Python',
      org: 'Infosys Springboard',
      dates: 'Certified',
    },
    {
      title: 'Internship Completion — Power BI',
      org: 'Power BI',
      dates: 'Completed',
    },
  ],

  skills: [
    { label: 'DevOps & Automation', items: ['Docker', 'Jenkins', 'Kubernetes', 'GitHub', 'VS Code'] },
    { label: 'Networking & Security', items: ['TCP/IP Fundamentals', 'VLAN Configuration', 'Inter-VLAN Routing', 'Static Routing', 'OSPF', 'SSH'] },
    { label: 'Programming & Data Tools', items: ['Python', 'HTML', 'Power BI', 'Cisco Packet Tracer'] },
    { label: 'Languages', items: ['English', 'Kannada', 'Hindi', 'Telugu'] },
    { label: 'Interests', items: ['Networking & Cybersecurity', 'DevOps Automation', 'Cloud Infrastructure', 'Software Development'] },
  ],

  tools: ['Docker', 'Jenkins', 'Kubernetes', 'GitHub', 'VS Code', 'Power BI', 'Cisco Packet Tracer'],
  languages: ['English', 'Kannada', 'Hindi', 'Telugu'],
  interests: ['Networking & Cybersecurity', 'DevOps Automation', 'Cloud Infrastructure', 'Software Development'],

  highlights: [
    { key: 'cicd', title: 'CI/CD Automation', text: 'Full-stack DevOps pipeline built with Docker, Jenkins, and Kubernetes for automated integration, deployment, and monitoring.' },
    { key: 'net', title: 'Network Security Fundamentals', text: 'Hands-on with TCP/IP, VLANs, Inter-VLAN routing, Static Routing, OSPF, and encrypted SSH remote management using RSA keys.' },
    { key: 'drone', title: 'Drone Fire Detection', text: 'Thermal and infrared aerial surveillance system streaming real-time data and GPS coordinates to command centers.' },
    { key: 'edu', title: 'B.E. in AI & Data Science', text: 'Shridevi Institute of Engineering and Technology, Tumkur (2023–2027). Current CGPA: 8.0.' },
  ],

  chips: [
    'Docker', 'Jenkins', 'Kubernetes', 'GitHub', 'VS Code',
    'TCP/IP', 'VLANs', 'Inter-VLAN Routing', 'Static Routing', 'OSPF', 'SSH',
    'Python', 'HTML', 'Power BI', 'Cisco Packet Tracer',
  ],
};

export default resume;
