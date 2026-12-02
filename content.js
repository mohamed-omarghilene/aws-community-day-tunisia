// =====================================================================
//  EDIT THIS FILE to update the speakers and the programme.
//  Save it, refresh the page, done. Nothing else needs to change.
//
//  Rules: every entry sits between { } and ends with a comma.
//  Text goes between 'single quotes' (write \' for an apostrophe).
//  Lines starting with // are ignored: remove the // to switch one on.
//  While a list is empty, the site shows the "coming soon" version.
//  To preview with sample data, add ?demo to the end of the address.
// =====================================================================

// Speakers. Only "name" is required.
// photo: put the picture in assets/speakers/ (square, about 600 x 600 px).
const SPEAKERS = [
  { name: 'Arnaud Jean', role: 'Senior Developer Advocate, AWS', talk: 'Create Your Own Role-Playing Game with Agentic AI Using Strands Agents', photo: 'assets/speakers/arnaud-jean.jpg' },
  { name: 'Khouloud Ghabi', role: "Leader, AWS Women's User Group Tunisia", talk: 'From Data to Intelligence: Building the Future with Machine Learning on AWS', workshop: 'Game On, Cloud On: Welcome to AWS Cloud Gaming', photo: 'assets/speakers/khouloud-ghabi.jpg' },
  { name: 'Rakia Ben Sassi', role: 'Senior Full-Stack Engineer, Google Developer Expert', workshop: 'From Laptop LangGraph to Production on AWS (Bedrock AgentCore + Serverless)', photo: 'assets/speakers/rakia-ben-sassi.jpg' },
  { name: 'Ferdaws Ksiksi', role: 'Software Engineer, AWS Certified', talk: 'Konoha Academy: Where the World of Naruto Meets AWS', photo: 'assets/speakers/ferdaws-ksiksi.jpg' },
  { name: 'Houria El Ghoul', role: 'Computer Science Instructor, ISET Kélibia', talk: 'Business Intelligence on AWS: From Data to Decisions', photo: 'assets/speakers/houria-el-ghoul.jpg' },
  { name: 'Mohamed Dridi', role: 'Systems Administrator, GDG Organizer', talk: 'From Prompt to Product: Build Your SaaS with Vibe Coding and AI', photo: 'assets/speakers/mohamed-dridi.jpg' },
  { name: 'Sameh Horri', role: 'Lecturer, ISET Kélibia', talk: 'From AI to Generative AI and AI Agents: Building the Next Generation of Intelligent Systems', photo: 'assets/speakers/sameh-horri.jpg' },
  { name: 'Mahdi Ben Fredj', role: 'Cybersecurity Engineering Student', talk: 'AWS Fundamentals', photo: 'assets/speakers/mahdi-ben-fredj.jpg' },
  // { name: 'Full Name', role: 'Job title, Company', talk: 'Title of the talk', workshop: 'Title of the workshop', photo: 'assets/speakers/full-name.jpg', link: 'https://www.linkedin.com/in/...' },
];

// Programme, in the order of the day. "time" and "title" are required.
// type is a small label: Keynote, Talk, Workshop, Break...
const PROGRAM = [
  // { time: '09:00', title: 'Doors open and coffee', type: 'Break' },
  // { time: '09:30', title: 'Opening keynote', speaker: 'Full Name', room: 'Main hall', type: 'Keynote' },
  // { time: '10:15', title: 'Title of the talk', speaker: 'Another Name', room: 'Room 2', type: 'Talk' },
];
