// CampusOS Mock Data

export const currentUser = {
  id: "usr_001",
  name: "Arjun Sharma",
  email: "arjun.sharma@campus.edu",
  role: "student",
  hostel: "Himalaya Block",
  room: "A-204",
  batch: "2024",
  department: "Computer Science",
  avatar: null,
};

export const timetable = [
  {
    id: "tt_001",
    subject: "Data Structures",
    room: "LH-302",
    time: "09:00",
    endTime: "10:30",
    day: "Monday",
    instructor: "Dr. Priya Mehta",
  },
  {
    id: "tt_002",
    subject: "Machine Learning",
    room: "CS-Lab 2",
    time: "11:00",
    endTime: "12:30",
    day: "Monday",
    instructor: "Prof. Rajesh Kumar",
  },
  {
    id: "tt_003",
    subject: "Database Systems",
    room: "LH-201",
    time: "14:00",
    endTime: "15:30",
    day: "Monday",
    instructor: "Dr. Ananya Singh",
  },
];

export const notices = [
  {
    id: "ntc_001",
    title: "Mid-Semester Examination Schedule",
    category: "Academic",
    date: "2024-01-20",
    priority: "high",
    read: false,
  },
  {
    id: "ntc_002",
    title: "Library Extended Hours",
    category: "Facility",
    date: "2024-01-19",
    priority: "normal",
    read: true,
  },
  {
    id: "ntc_003",
    title: "Placement Drive: Tech Corp",
    category: "Placement",
    date: "2024-01-18",
    priority: "high",
    read: false,
  },
];

export const deadlines = [
  {
    id: "dl_001",
    title: "ML Assignment 3",
    subject: "Machine Learning",
    dueDate: "2024-01-25T23:59:00",
    type: "assignment",
  },
  {
    id: "dl_002",
    title: "Database Project Submission",
    subject: "Database Systems",
    dueDate: "2024-01-28T17:00:00",
    type: "project",
  },
  {
    id: "dl_003",
    title: "Research Paper Review",
    subject: "Data Structures",
    dueDate: "2024-01-30T12:00:00",
    type: "review",
  },
];

export const subjects = [
  {
    id: "sub_001",
    name: "Data Structures",
    code: "CS301",
    instructor: "Dr. Priya Mehta",
    credits: 4,
    attendance: 85,
    grade: "A",
    resources: 12,
    assignments: 3,
    discussions: 8,
  },
  {
    id: "sub_002",
    name: "Machine Learning",
    code: "CS401",
    instructor: "Prof. Rajesh Kumar",
    credits: 4,
    attendance: 78,
    grade: "A-",
    resources: 18,
    assignments: 5,
    discussions: 15,
  },
  {
    id: "sub_003",
    name: "Database Systems",
    code: "CS302",
    instructor: "Dr. Ananya Singh",
    credits: 3,
    attendance: 92,
    grade: "A+",
    resources: 9,
    assignments: 4,
    discussions: 6,
  },
  {
    id: "sub_004",
    name: "Computer Networks",
    code: "CS303",
    instructor: "Prof. Vikram Patel",
    credits: 3,
    attendance: 88,
    grade: "B+",
    resources: 7,
    assignments: 2,
    discussions: 4,
  },
];

export const messMenu = {
  today: {
    breakfast: {
      time: "07:30 - 09:30",
      items: ["Aloo Paratha", "Curd", "Butter", "Tea/Coffee", "Fresh Fruits"],
    },
    lunch: {
      time: "12:30 - 14:30",
      items: ["Rajma", "Jeera Rice", "Roti", "Salad", "Buttermilk"],
    },
    dinner: {
      time: "19:30 - 21:30",
      items: ["Paneer Butter Masala", "Dal Tadka", "Naan", "Rice", "Gulab Jamun"],
    },
  },
  crowdIndex: {
    status: "moderate",
    count: 145,
    capacity: 300,
    bestTime: "08:05 - 08:20",
  },
};

export const preorders = [
  {
    id: "po_001",
    userId: "usr_001",
    meal: "dinner",
    date: "2024-01-22",
    window: "19:30 - 19:45",
    token: "DIN-0047",
    addOns: ["Extra Roti", "Sweet"],
    status: "confirmed",
  },
];

export const crowdHistory = [
  { time: "07:30", count: 45, status: "quiet" },
  { time: "08:00", count: 120, status: "moderate" },
  { time: "08:30", count: 180, status: "busy" },
  { time: "12:30", count: 80, status: "quiet" },
  { time: "13:00", count: 210, status: "busy" },
  { time: "19:30", count: 95, status: "moderate" },
];

export const feedback = [
  {
    id: "fb_001",
    userId: "usr_001",
    meal: "lunch",
    date: "2024-01-21",
    score: 4,
    tags: ["Tasty", "Good Portion"],
    comment: "Dal was excellent today",
  },
];

export const tickets = [
  {
    id: "tkt_001",
    type: "Maintenance",
    title: "AC not working",
    description: "Room AC is not cooling properly",
    location: "A-204, Himalaya Block",
    status: "in_progress",
    priority: "medium",
    createdAt: "2024-01-20T10:30:00",
    sla: "24h",
    assignedTo: "Maintenance Team",
  },
  {
    id: "tkt_002",
    type: "IT",
    title: "WiFi connectivity issue",
    description: "Unable to connect to campus WiFi",
    location: "Library 2nd Floor",
    status: "open",
    priority: "high",
    createdAt: "2024-01-22T08:00:00",
    sla: "4h",
    assignedTo: null,
  },
];

export const placements = [
  {
    id: "plc_001",
    company: "Google",
    role: "Software Engineer",
    location: "Bangalore",
    package: "32 LPA",
    deadline: "2024-02-01T23:59:00",
    eligibility: {
      cgpa: 8.0,
      branches: ["CSE", "IT", "ECE"],
      backlogs: 0,
    },
    isEligible: true,
    checklist: [
      { item: "Resume Updated", completed: true },
      { item: "Coding Test", completed: true },
      { item: "Technical Interview", completed: false },
      { item: "HR Interview", completed: false },
    ],
    status: "in_progress",
  },
  {
    id: "plc_002",
    company: "Microsoft",
    role: "SDE Intern",
    location: "Hyderabad",
    package: "28 LPA",
    deadline: "2024-02-05T23:59:00",
    eligibility: {
      cgpa: 7.5,
      branches: ["CSE", "IT"],
      backlogs: 0,
    },
    isEligible: true,
    checklist: [
      { item: "Resume Updated", completed: true },
      { item: "Online Assessment", completed: false },
      { item: "Technical Round 1", completed: false },
      { item: "Technical Round 2", completed: false },
    ],
    status: "not_started",
  },
  {
    id: "plc_003",
    company: "Amazon",
    role: "SDE-1",
    location: "Chennai",
    package: "26 LPA",
    deadline: "2024-02-10T23:59:00",
    eligibility: {
      cgpa: 7.0,
      branches: ["CSE", "IT", "ECE", "EEE"],
      backlogs: 1,
    },
    isEligible: true,
    checklist: [
      { item: "Resume Updated", completed: false },
      { item: "Aptitude Test", completed: false },
      { item: "Coding Round", completed: false },
      { item: "Interview", completed: false },
    ],
    status: "not_started",
  },
];

export const leaveRequests = [
  {
    id: "lv_001",
    userId: "usr_001",
    type: "outpass",
    fromDate: "2024-01-25",
    toDate: "2024-01-25",
    reason: "Medical appointment",
    destination: "City Hospital",
    emergencyContact: "+91 98765 43210",
    status: "approved",
    approvals: [
      { role: "Warden", status: "approved", date: "2024-01-22T14:30:00" },
    ],
    qrCode: "OUTP-2401-0047",
  },
];

export const sosIncidents = [
  {
    id: "sos_001",
    userId: "usr_001",
    timestamp: "2024-01-15T22:45:00",
    type: "security",
    status: "resolved",
    location: "Near Main Gate",
    optedLocation: true,
    responder: "Security Team",
    resolvedAt: "2024-01-15T23:05:00",
  },
];

export const automations = [
  {
    id: "auto_001",
    name: "Notice → Action",
    description: "Automatically creates tasks from important notices",
    icon: "FileText",
    active: true,
  },
  {
    id: "auto_002",
    name: "Timetable Autopilot",
    description: "Syncs schedule changes to your calendar",
    icon: "Calendar",
    active: true,
  },
  {
    id: "auto_003",
    name: "Resource Ranking",
    description: "Prioritizes study materials by relevance",
    icon: "Star",
    active: false,
  },
  {
    id: "auto_004",
    name: "Mess Accountability",
    description: "Tracks feedback to improvement actions",
    icon: "ChefHat",
    active: true,
  },
  {
    id: "auto_005",
    name: "Deadline Guardian",
    description: "Smart reminders for placement deadlines",
    icon: "Shield",
    active: true,
  },
  {
    id: "auto_006",
    name: "Ticket Escalation",
    description: "Auto-escalates unresolved tickets",
    icon: "ArrowUpCircle",
    active: true,
  },
];

export const roomBookings = [
  {
    id: "rm_001",
    room: "Conference Room A",
    date: "2024-01-25",
    time: "14:00 - 16:00",
    purpose: "Project Discussion",
    status: "confirmed",
  },
];

export const transportUpdates = [
  {
    id: "tr_001",
    route: "Campus - City Center",
    nextDeparture: "14:30",
    status: "on_time",
    capacity: "Available",
  },
  {
    id: "tr_002",
    route: "Campus - Railway Station",
    nextDeparture: "15:00",
    status: "delayed",
    delay: "10 min",
    capacity: "Limited",
  },
];

export const lostAndFound = [
  {
    id: "lf_001",
    type: "lost",
    item: "Blue Water Bottle",
    location: "Library 1st Floor",
    date: "2024-01-21",
    status: "open",
    contact: "arjun.sharma@campus.edu",
  },
];
