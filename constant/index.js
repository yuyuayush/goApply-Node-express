


export const mockPrograms = [
  {
    id: 1,
    university: "University of Melbourne",
    program: "Master of Data Science",
    city: "Melbourne",
    state: "Victoria",
    duration: "2 years",
    tuition: "$45,824 AUD/year",
    ranking: "#33 Global",
    rating: 4.8,
    deadline: "Feb 28, 2025",
    requirements: ["GPA: 3.5+", "IELTS: 6.5+", "Work Experience: 2+ years"],
    tags: ["Industry-focused", "Internship", "Part-time work allowed"]
  },
  {
    id: 2,
    university: "Australian National University",
    program: "Master of Computing",
    city: "Canberra",
    state: "ACT",
    duration: "2 years",
    tuition: "$47,940 AUD/year",
    ranking: "#27 Global",
    rating: 4.7,
    deadline: "Mar 31, 2025",
    requirements: ["GPA: 3.6+", "IELTS: 6.5+", "Programming Experience"],
    tags: ["Research-based", "AI/ML", "Government partnerships"]
  },
  {
    id: 3,
    university: "University of Sydney",
    program: "Master of Information Technology",
    city: "Sydney",
    state: "New South Wales",
    duration: "2 years",
    tuition: "$48,500 AUD/year",
    ranking: "#42 Global",
    rating: 4.6,
    deadline: "Jan 31, 2025",
    requirements: ["GPA: 3.4+", "IELTS: 6.5+", "Programming Background"],
    tags: ["Industry partnerships", "Flexible study", "Career support"]
  },
  {
    id: 4,
    university: "Monash University",
    program: "Master of Applied Data Science",
    city: "Melbourne",
    state: "Victoria",
    duration: "1.5-2 years",
    tuition: "$46,000 AUD/year",
    ranking: "#57 Global",
    rating: 4.5,
    deadline: "Mar 15, 2025",
    requirements: ["GPA: 3.3+", "IELTS: 6.5+", "Math/Stats Background"],
    tags: ["Industry-focused", "Flexible duration", "Research projects"]
  },
  {
    id: 5,
    university: "University of Queensland",
    program: "Master of Computer Science",
    city: "Brisbane",
    state: "Queensland",
    duration: "2 years",
    tuition: "$44,672 AUD/year",
    ranking: "#50 Global",
    rating: 4.4,
    deadline: "May 31, 2025",
    requirements: ["GPA: 3.2+", "IELTS: 6.5+", "CS Background preferred"],
    tags: ["Research excellence", "Thesis option", "Industry connections"]
  },
  {
    id: 6,
    university: "University of Western Australia",
    program: "Master of Information Technology",
    city: "Perth",
    state: "Western Australia",
    duration: "2 years",
    tuition: "$39,800 AUD/year",
    ranking: "#92 Global",
    rating: 4.3,
    deadline: "Jun 30, 2025",
    requirements: ["GPA: 3.0+", "IELTS: 6.5+", "Any Bachelor's degree"],
    tags: ["Career conversion", "Practical focus", "Work placement"]
  }
]

export const mockApplications = [
    {
        id: 1,
        university: "University of Toronto",
        program: "Master of Science in Computer Science",
        country: "Canada",
        status: "rejected",
        statusColor: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
        progress: 85,
        submittedDate: "Nov 15, 2024",
        deadline: "Dec 15, 2024",
        applicationFee: "$125 CAD",
        documents: ["Transcripts", "SOP", "LORs", "Resume"],
        missingDocuments: ["English Test Score"],
        lastUpdate: "2 days ago"
    },
    {
        id: 2,
        university: "University of Melbourne",
        program: "Master of Data Science",
        country: "Australia",
        status: "submitted",
        statusColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
        progress: 100,
        submittedDate: "Oct 20, 2024",
        deadline: "Jan 31, 2025",
        applicationFee: "$100 AUD",
        documents: ["Transcripts", "SOP", "LORs", "Resume", "IELTS"],
        missingDocuments: [],
        lastUpdate: "1 week ago"
    },
    {
        id: 3,
        university: "ETH Zurich",
        program: "Master in Computer Science",
        country: "Switzerland",
        status: "accepted",
        statusColor: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
        progress: 100,
        submittedDate: "Sep 10, 2024",
        deadline: "Dec 15, 2024",
        applicationFee: "€150",
        documents: ["Transcripts", "SOP", "LORs", "Resume", "TOEFL"],
        missingDocuments: [],
        lastUpdate: "3 days ago"
    },
    {
        id: 4,
        university: "Imperial College London",
        program: "MSc Artificial Intelligence",
        country: "United Kingdom",
        status: "draft",
        statusColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
        progress: 60,
        submittedDate: "Not submitted",
        deadline: "Feb 28, 2025",
        applicationFee: "£75",
        documents: ["Transcripts", "SOP"],
        missingDocuments: ["LORs", "Resume", "English Test"],
        lastUpdate: "5 days ago"
    }
]

export const documents = [
    {
        id: 1,
        name: "Academic Transcripts - Bachelor's Degree",
        type: "Transcript",
        format: "PDF",
        size: "2.4 MB",
        uploadDate: "Nov 10, 2024",
        status: "verified",
        statusColor: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
        universities: ["University of Toronto", "ETH Zurich"],
        required: true,
        expiryDate: null
    },
    {
        id: 2,
        name: "Statement of Purpose - Computer Science",
        type: "SOP",
        format: "PDF",
        size: "1.8 MB",
        uploadDate: "Nov 12, 2024",
        status: "draft",
        statusColor: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
        universities: ["University of Toronto", "University of Melbourne"],
        required: true,
        expiryDate: null
    },
    {
        id: 3,
        name: "IELTS Academic Test Report",
        type: "English Test",
        format: "PDF",
        size: "850 KB",
        uploadDate: "Oct 15, 2024",
        status: "verified",
        statusColor: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
        universities: ["University of Melbourne"],
        required: true,
        expiryDate: "Oct 15, 2026"
    },
    {
        id: 4,
        name: "Letter of Recommendation - Prof. Smith",
        type: "LOR",
        format: "PDF",
        size: "1.2 MB",
        uploadDate: "Nov 5, 2024",
        status: "verified",
        statusColor: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
        universities: ["University of Toronto", "ETH Zurich", "Imperial College London"],
        required: true,
        expiryDate: null
    },
    {
        id: 5,
        name: "Updated Resume - 2024",
        type: "Resume",
        format: "PDF",
        size: "640 KB",
        uploadDate: "Nov 14, 2024",
        status: "verified",
        statusColor: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
        universities: ["University of Toronto", "University of Melbourne", "ETH Zurich", "Imperial College London"],
        required: true,
        expiryDate: null
    },
    {
        id: 6,
        name: "TOEFL iBT Score Report",
        type: "English Test",
        format: "PDF",
        size: "920 KB",
        uploadDate: "Sep 20, 2024",
        status: "verified",
        statusColor: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
        universities: ["ETH Zurich"],
        required: true,
        expiryDate: "Sep 20, 2026"
    },
    {
        id: 7,
        name: "Portfolio - Software Projects",
        type: "Portfolio",
        format: "PDF",
        size: "15.2 MB",
        uploadDate: "Nov 8, 2024",
        status: "draft",
        statusColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
        universities: [],
        required: false,
        expiryDate: null
    }
]

export const deadlines = [
    {
        id: 1,
        title: "University of Toronto - Application Deadline",
        university: "University of Toronto",
        program: "Master of Science in Computer Science",
        country: "Canada",
        date: "2024-12-15",
        type: "Application",
        priority: "high",
        status: "upcoming",
        daysLeft: 10,
        requirements: ["Transcripts", "SOP", "LORs", "Resume", "English Test"],
        completed: ["Transcripts", "SOP", "LORs", "Resume"],
        notes: "Final deadline - no extensions available"
    },
    {
        id: 2,
        title: "Imperial College London - Document Submission",
        university: "Imperial College London",
        program: "MSc Artificial Intelligence",
        country: "United Kingdom",
        date: "2024-12-20",
        type: "Documents",
        priority: "medium",
        status: "upcoming",
        daysLeft: 15,
        requirements: ["LORs", "Resume", "English Test"],
        completed: [],
        notes: "Submit remaining documents"
    },
    {
        id: 3,
        title: "ETH Zurich - Scholarship Application",
        university: "ETH Zurich",
        program: "Master in Computer Science",
        country: "Switzerland",
        date: "2024-12-31",
        type: "Scholarship",
        priority: "high",
        status: "upcoming",
        daysLeft: 26,
        requirements: ["Essay", "Financial Documents", "Research Proposal"],
        completed: ["Essay"],
        notes: "Merit-based scholarship deadline"
    },
    {
        id: 4,
        title: "University of Melbourne - Interview Confirmation",
        university: "University of Melbourne",
        program: "Master of Data Science",
        country: "Australia",
        date: "2024-12-08",
        type: "Interview",
        priority: "high",
        status: "upcoming",
        daysLeft: 3,
        requirements: ["Confirm availability", "Prepare presentation"],
        completed: ["Confirm availability"],
        notes: "Video interview via Zoom"
    },
    {
        id: 5,
        title: "MIT - Early Decision Deadline",
        university: "Massachusetts Institute of Technology",
        program: "Master of Engineering",
        country: "United States",
        date: "2024-11-01",
        type: "Application",
        priority: "high",
        status: "overdue",
        daysLeft: -34,
        requirements: ["Complete Application"],
        completed: [],
        notes: "Missed deadline - consider regular decision"
    },
    {
        id: 6,
        title: "University of Oxford - Reference Letters",
        university: "University of Oxford",
        program: "MSc Computer Science",
        country: "United Kingdom",
        date: "2025-01-15",
        type: "Documents",
        priority: "medium",
        status: "upcoming",
        daysLeft: 41,
        requirements: ["3 Academic References"],
        completed: ["2 Academic References"],
        notes: "Waiting for final reference"
    }
]

export const conversations = [
    {
        id: 1,
        name: "Dr. Sarah Chen",
        role: "Admissions Officer",
        university: "University of Toronto",
        avatar: "/placeholder-user.jpg",
        lastMessage: "Thank you for your application. We'll review it and get back to you within 2 weeks.",
        timestamp: "2:30 PM",
        unread: 0,
        online: true,
        type: "university"
    },
    {
        id: 2,
        name: "Prof. Michael Johnson",
        role: "Research Supervisor",
        university: "ETH Zurich",
        avatar: "/placeholder-user.jpg",
        lastMessage: "I'd like to discuss your research interests. Are you available for a call this week?",
        timestamp: "Yesterday",
        unread: 2,
        online: false,
        type: "university"
    },
    {
        id: 3,
        name: "Application Support",
        role: "Support Team",
        university: "University of Melbourne",
        avatar: "/placeholder-user.jpg",
        lastMessage: "Your document has been successfully uploaded and is under review.",
        timestamp: "Yesterday",
        unread: 0,
        online: true,
        type: "support"
    },
    {
        id: 4,
        name: "Emma Rodriguez",
        role: "Current Student",
        university: "Imperial College London",
        avatar: "/placeholder-user.jpg",
        lastMessage: "Happy to help with any questions about the program! The coursework is challenging but rewarding.",
        timestamp: "2 days ago",
        unread: 1,
        online: false,
        type: "student"
    },
    {
        id: 5,
        name: "GoApply Mentor",
        role: "Application Mentor",
        university: "GoApply",
        avatar: "/placeholder-user.jpg",
        lastMessage: "Great work on your SOP! I've added some suggestions for improvement.",
        timestamp: "3 days ago",
        unread: 0,
        online: true,
        type: "mentor"
    }
]

export const messages = [
    {
        id: 1,
        senderId: 2,
        content: "Hi! I saw your research proposal on machine learning applications in healthcare. Very interesting work!",
        timestamp: "10:30 AM",
        type: "text"
    },
    {
        id: 2,
        senderId: "me",
        content: "Thank you, Professor Johnson! I'm really passionate about this field and would love to contribute to your research group.",
        timestamp: "10:35 AM",
        type: "text"
    },
    {
        id: 3,
        senderId: 2,
        content: "That's great to hear. I'd like to discuss your research interests in more detail. Are you available for a video call this week?",
        timestamp: "10:40 AM",
        type: "text"
    },
    {
        id: 4,
        senderId: "me",
        content: "Absolutely! I'm available Tuesday and Thursday afternoons. What time works best for you?",
        timestamp: "10:42 AM",
        type: "text"
    },
    {
        id: 5,
        senderId: 2,
        content: "Thursday at 2 PM works perfectly. I'll send you a calendar invite with the meeting link.",
        timestamp: "11:15 AM",
        type: "text"
    }
]
