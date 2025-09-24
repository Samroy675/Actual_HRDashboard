export interface Job {
    id: number;
    title: string;
    experience: string;
    openings: number;
    status: 'Active' | 'Inactive' | 'Approved';
    description: string;
    requiredSkills: string[];
    interviewRounds: number;
  }
  
  export interface Applicant {
    id: number;
    name: string;
    email: string;
    phone: string;
    jobId: number;
    score: number;
    appliedDate: string;
    lastUpdated: string;
    currentRound: number;
    status: 'Applied' | 'Interview Scheduled' | 'In Progress' | 'Rejected';
    resumeUrl: string;
  }
  
  export interface Interview {
    id: number;
    applicantId: number;
    applicantName: string;
    date: string;
    time: string;
    duration: number;
    interviewer: string;
    round: number;
    status: 'Scheduled' | 'Completed' | 'Cancelled';
  }
  
  export interface DashboardMetrics {
    activeJobs: number;
    totalApplications: number;
    pendingReview: number;
    scheduledInterviews: number;
  }