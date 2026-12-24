export const profile = {
  name: 'Saurabh Kumar Yadav',
  shortName: 'Saurabh',
  role: 'Full-stack Developer',
  location: 'Biratnagar, Nepal',
  email: 'saurabyada13@gmail.com',
  github: 'https://github.com/Saurab2006',
  linkedin: 'https://www.linkedin.com/in/saurabh-yadav-112b061b3/',
  resume: '/assets/Saurabh-Kumar-Yadav-CV.pdf',
  college: 'Biratnagar International College',
}

export const navigation = [
  ['home', 'Home'], ['about', 'About'], ['journey', 'Journey'],
  ['skills', 'Skills'], ['projects', 'Projects'], ['highlights', 'Highlights'], ['contact', 'Contact'],
]

export const skillGroups = [
  { title: 'Programming languages', items: ['C#', 'Java', 'JavaScript', 'Python', 'PHP'] },
  { title: 'Web development', items: ['HTML5', 'CSS3', 'React', 'Next.js', 'Bootstrap', 'Node.js', 'Express.js'] },
  { title: 'Databases', items: ['MongoDB', 'MySQL'] },
  { title: 'Tools & platforms', items: ['Git', 'GitHub', 'Apache', 'XAMPP'] },
  { title: 'Design & creative', items: ['Figma'] },
  { title: 'Data & analysis', items: ['NumPy', 'Pandas', 'Matplotlib'] },
  { title: 'AI & APIs', items: ['Google Gemini', 'LLMs', 'Prompt engineering', 'API integrations', 'Webhook basics'] },
  { title: 'Other interests', items: ['Unity', 'Riot Games'] },
]

export const journey = [
  { type: 'Experience', title: 'Development Platform Intern', place: 'Biratnagar International College', time: '1 year', description: 'Developed backend APIs and database functionality for college software projects, connected APIs to React frontends using JSON, and debugged issues with Git and shared team workflows.' },
  { type: 'Education', title: "Bachelor’s Degree in Computer Science", place: 'Biratnagar International College · UK-affiliated', time: 'Academic journey', description: 'Academic background in computer science alongside practical work in full-stack development and software projects.' },
]

export const projects = [
  {
    slug: 'civic-drishti', name: 'Civicदृष्टि', category: 'Web', kind: 'Civic technology',
    description: 'A civic accountability platform connecting citizen reports with public budget information in Nepal.',
    stack: ['Next.js', 'Express.js', 'MongoDB', 'Mongoose'],
    repo: 'https://github.com/Saurab2006/SEP-PROJECTS-CivicDrishti-',
    demo: 'https://civic-drishti.vercel.app/', image: '/assets/civic-drishti.png', imageAlt: 'Civicदृष्टि public deployment landing page', art: 'civic',
    problem: 'Citizens need a clearer way to report local issues and understand how public resources are used.',
    objective: 'Bring civic reporting and budget transparency into a bilingual platform for citizens and local authorities.',
    features: ['Location and category based issue reports', 'Report verification, assignment and resolution tracking', 'Budget exploration by sector, district and fiscal year', 'Role based workflows and simplified AI briefs'],
    contribution: 'This project is documented in my CV. Individual responsibilities are not specified there.',
  },
  {
    slug: 'reportscan', name: 'ReportScan', category: 'AI', kind: 'AI application',
    description: 'An educational medical report analysis application powered by Google Gemini.',
    stack: ['Next.js', 'Express.js', 'Google Gemini', 'MongoDB'],
    repo: 'https://github.com/Saurab2006/Report-scanner', art: 'report', image: '/assets/reportscan.jpg', imageAlt: 'ReportScan frontend, branded SwasthaScan', imageCaption: 'Local frontend screenshot. The interface uses the name SwasthaScan.',
    problem: 'Medical reports can be difficult to read without context or a plain language explanation.',
    objective: 'Provide educational report summaries while clearly distinguishing them from medical diagnosis.',
    features: ['JPG, PNG and PDF report uploads', 'Google Gemini based educational analysis', 'Separate Next.js frontend and Express backend'],
    contribution: 'My CV describes building the Next.js frontend and standalone Express backend.',
  },
  {
    slug: 'student-counselling', name: 'Student Counselling Management System', category: 'Web', kind: 'Education',
    description: 'A full-stack application to digitise the college counselling process.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB'], art: 'student',
    image: '/assets/student-counselling.webp', imageAlt: 'Concept artwork for the student counselling workspace', imageCaption: 'Concept artwork illustrating the counselling workflow. It is not a screenshot of the application.',
    problem: 'A college counselling process benefits from a central digital workflow.',
    objective: 'Digitise the counselling process for a college using a full-stack web application.',
    features: ['React frontend components', 'Backend APIs using Node.js and Express', 'MongoDB database functionality'],
    contribution: 'I contributed frontend components, backend APIs and database functionality. A public repository is not listed in my CV.',
  },
  {
    slug: 'hospital-management', name: 'Global Hospital Management System', category: 'Web', kind: 'Healthcare',
    description: 'A role based hospital application for appointments, patient records and billing.',
    stack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'TCPDF'],
    repo: 'https://github.com/Saurab2006/Global-Hospital-Management-System', art: 'hospital',
    image: '/assets/hospital-management.webp', imageAlt: 'Captured Global Hospital registration interface', imageCaption: 'Registration interface captured from the public project.',
    problem: 'Hospital staff and patients need a shared way to manage appointments and records.',
    objective: 'Support common hospital workflows for administrators, doctors and patients.',
    features: ['Appointment booking and doctor search', 'Patient records and prescriptions', 'Billing and PDF payment receipts'],
    contribution: 'This project is listed in my CV. Individual responsibilities are not specified there.',
  },
  {
    slug: 'banking-system', name: 'Banking System', category: 'Desktop', kind: 'Software engineering',
    description: 'A Java desktop application for account operations and transfers with CSV account loading.',
    stack: ['Java', 'Swing', 'CSV'],
    repo: 'https://github.com/Saurab2006/Banking-System', art: 'bank',
    image: '/assets/banking-system.webp', imageAlt: 'Concept artwork showing banking account operations', imageCaption: 'Concept artwork illustrating the documented account operations.',
    problem: 'Account operations need a consistent way to manage balances and transfers.',
    objective: 'Implement a desktop banking workflow with account data loaded from a CSV file.',
    features: ['Create accounts, deposit and withdraw', 'Transfer funds between accounts', 'Java Swing graphical interface'],
    contribution: 'The public repository documents the implementation. Individual responsibilities are not specified in its README.',
  },
  {
    slug: 'elemental-hands', name: 'Elemental Hands', category: 'Creative', kind: 'Computer vision',
    description: 'A browser experiment that turns hand gestures into fire and ice particle effects.',
    stack: ['JavaScript', 'MediaPipe Hands', 'Canvas API'],
    repo: 'https://github.com/Saurab2006/Handfire-vfx', art: 'elemental',
    image: '/assets/elemental-hands.webp', imageAlt: 'Concept artwork of fire and ice particle streams', imageCaption: 'Concept artwork illustrating the fire and ice particle effects.',
    problem: 'Explore how live hand tracking can drive expressive browser visuals.',
    objective: 'Create an interactive webcam experience with locally rendered elemental effects.',
    features: ['Live hand landmark tracking', 'Fire and ice particle streams', 'Gesture based heart merge and video recording'],
    contribution: 'The public repository documents the implementation. Individual responsibilities are not specified in its README.',
  },
]


