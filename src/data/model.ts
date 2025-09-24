import { Job, Applicant, Interview, DashboardMetrics } from '../types/index'

export const jobs: Job[] = [
  {
    id: 1,
    title: '.NET Developer',
    experience: '3+ years',
    openings: 5,
    status: 'Active',
    description: 'We are looking for a skilled .NET developer to join our team. The candidate should have experience with C#, ASP.NET Core, and Entity Framework.',
    requiredSkills: ['C#', 'ASP.NET Core', 'Entity Framework', 'SQL Server', 'REST API', 'MVC', 'Git'],
    interviewRounds: 3
  },
  {
    id: 2,
    title: 'Java Developer',
    experience: '4+ years',
    openings: 3,
    status: 'Active',
    description: 'Looking for a Java developer with experience in Spring Boot and microservices architecture.',
    requiredSkills: ['Java', 'Spring Boot', 'Microservices', 'MySQL', 'REST API', 'Maven', 'Docker'],
    interviewRounds: 3
  },
  {
    id: 3,
    title: 'Frontend Developer',
    experience: '2+ years',
    openings: 4,
    status: 'Active',
    description: 'Looking for a Frontend Developer skilled in React, TypeScript, and Tailwind CSS to build responsive web applications.',
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS', 'Redux'],
    interviewRounds: 2
  },
  {
    id: 4,
    title: 'Backend Developer (Node.js)',
    experience: '3+ years',
    openings: 2,
    status: 'Active',
    description: 'Seeking a Backend Developer experienced in Node.js, Express, and MongoDB for building RESTful APIs.',
    requiredSkills: ['Node.js', 'Express', 'MongoDB', 'REST API', 'JWT', 'Git', 'Docker'],
    interviewRounds: 3
  },
  {
    id: 5,
    title: 'Full Stack Developer',
    experience: '5+ years',
    openings: 1,
    status: 'Active',
    description: 'We need a Full Stack Developer with expertise in both frontend and backend technologies to deliver end-to-end solutions.',
    requiredSkills: ['React', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'REST API', 'AWS'],
    interviewRounds: 4
  },
  {
    id: 6,
    title: 'Data Scientist',
    experience: '3+ years',
    openings: 2,
    status: 'Active',
    description: 'Looking for a Data Scientist proficient in Python, machine learning, and data visualization to analyze large datasets.',
    requiredSkills: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'TensorFlow', 'Matplotlib', 'SQL'],
    interviewRounds: 3
  },
  {
    id: 7,
    title: 'DevOps Engineer',
    experience: '4+ years',
    openings: 2,
    status: 'Active',
    description: 'Hiring a DevOps Engineer with experience in CI/CD pipelines, AWS, and containerization technologies.',
    requiredSkills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Git', 'Linux'],
    interviewRounds: 3
  },
];

export const applicants: Applicant[] = [
  {
    id: 1,
    name: 'Emma Taylor',
    email: 'emma.candidate@gmail.com',
    phone: '+1-555-0106',
    jobId: 1,
    score: 6,
    appliedDate: '2/2/2024',
    lastUpdated: '2/3/2024',
    currentRound: 1,
    status: 'Interview Scheduled',
    resumeUrl: '/uploads/resumes/emma_taylor_resume.pdf'
  },
  {
    id: 2,
    name: 'Alex Davis',
    email: 'alex.candidate@gmail.com',
    phone: '+1-555-0105',
    jobId: 1,
    score: 8,
    appliedDate: '2/1/2024',
    lastUpdated: '2/3/2024',
    currentRound: 2,
    status: 'In Progress',
    resumeUrl: '/uploads/resumes/alex_davis_resume.pdf'
  },
  {
    id: 3,
    name: 'Michael Chen',
    email: 'michael.chen@gmail.com',
    phone: '+1-555-0107',
    jobId: 2,
    score: 9,
    appliedDate: '2/3/2024',
    lastUpdated: '2/3/2024',
    currentRound: 1,
    status: 'Applied',
    resumeUrl: '/uploads/resumes/michael_chen_resume.pdf'
  }
];

export const interviews: Interview[] = [
  {
    id: 1,
    applicantId: 1,
    applicantName: 'Alex Davis',
    date: '2/5/2024',
    time: '8:30:00 PM',
    duration: 60,
    interviewer: 'John Smith',
    round: 2,
    status: 'Scheduled'
  }
];

export const dashboardMetrics: DashboardMetrics = {
  activeJobs: 2,
  totalApplications: 3,
  pendingReview: 1,
  scheduledInterviews: 1
};

export const interviewers = [
  'John Smith',
  'Sarah Wilson',
  'Mike Johnson',
  'Emily Davis',
  'David Brown'
];