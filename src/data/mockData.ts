export const departments = [
  { title: "Cardiology", doctorCount: 18, description: "Heart and cardiovascular system care", accentColor: "dept-cardiology" },
  { title: "Neurology", doctorCount: 14, description: "Brain, spine and nervous system", accentColor: "dept-neurology" },
  { title: "Orthopedics", doctorCount: 22, description: "Bone, joint and muscle care", accentColor: "dept-orthopedics" },
  { title: "Pediatrics", doctorCount: 16, description: "Specialized care for children", accentColor: "dept-pediatrics" },
  { title: "Dermatology", doctorCount: 10, description: "Skin, hair and nail treatments", accentColor: "dept-dermatology" },
  { title: "Ophthalmology", doctorCount: 12, description: "Eye care and vision health", accentColor: "dept-ophthalmology" },
  { title: "Oncology", doctorCount: 15, description: "Cancer diagnosis and treatment", accentColor: "dept-oncology" },
  { title: "Dentistry", doctorCount: 20, description: "Oral and dental healthcare", accentColor: "dept-dentistry" },
];

export const doctors = [
  { name: "Dr. Sarah Mitchell", specialty: "Cardiologist", rating: 4.9, reviews: 284, experience: "15 yrs", location: "Building A, Floor 3", available: true },
  { name: "Dr. James Chen", specialty: "Neurologist", rating: 4.8, reviews: 196, experience: "12 yrs", location: "Building B, Floor 2", available: true },
  { name: "Dr. Emily Rodriguez", specialty: "Orthopedic Surgeon", rating: 4.9, reviews: 312, experience: "18 yrs", location: "Building A, Floor 5", available: false },
  { name: "Dr. Michael Park", specialty: "Pediatrician", rating: 4.7, reviews: 428, experience: "10 yrs", location: "Building C, Floor 1", available: true },
  { name: "Dr. Lisa Thompson", specialty: "Dermatologist", rating: 4.8, reviews: 156, experience: "8 yrs", location: "Building B, Floor 4", available: true },
  { name: "Dr. David Kumar", specialty: "Oncologist", rating: 4.9, reviews: 245, experience: "20 yrs", location: "Building A, Floor 6", available: false },
];

export const reviews = [
  { name: "Amanda S.", rating: 5, date: "Jan 2026", text: "Dr. Mitchell was incredibly thorough and caring. She explained everything clearly and made me feel completely at ease during my cardiac checkup.", doctor: "Dr. Sarah Mitchell" },
  { name: "Robert T.", rating: 5, date: "Dec 2025", text: "The neurology department is world-class. Dr. Chen diagnosed my condition when others couldn't. Truly grateful for the care I received.", doctor: "Dr. James Chen" },
  { name: "Maria L.", rating: 4, date: "Jan 2026", text: "Great experience with the pediatrics team. Dr. Park was wonderful with my daughter, very patient and knowledgeable.", doctor: "Dr. Michael Park" },
  { name: "Steven K.", rating: 5, date: "Feb 2026", text: "Had my knee surgery with Dr. Rodriguez. The recovery was smooth and the follow-up care was exceptional. Highly recommend!", doctor: "Dr. Emily Rodriguez" },
  { name: "Jennifer W.", rating: 5, date: "Jan 2026", text: "Dr. Thompson resolved my skin condition in just two visits. The clinic is modern, clean, and the staff is very professional.", doctor: "Dr. Lisa Thompson" },
  { name: "Carlos M.", rating: 4, date: "Nov 2025", text: "Excellent oncology department. Dr. Kumar is compassionate and always takes time to answer all questions. The support team is incredible.", doctor: "Dr. David Kumar" },
];

export const dashboardStats = [
  { label: "Total Appointments", value: "1,247", change: "+12.5%", positive: true },
  { label: "Active Patients", value: "8,934", change: "+5.2%", positive: true },
  { label: "Revenue", value: "$284K", change: "+8.1%", positive: true },
  { label: "Satisfaction Rate", value: "96.8%", change: "-0.3%", positive: false },
];

export const recentAppointments = [
  { patient: "John Davis", doctor: "Dr. Sarah Mitchell", department: "Cardiology", time: "10:00 AM", status: "Confirmed" },
  { patient: "Emily Brown", doctor: "Dr. James Chen", department: "Neurology", time: "11:30 AM", status: "Pending" },
  { patient: "Mark Wilson", doctor: "Dr. Michael Park", department: "Pediatrics", time: "2:00 PM", status: "Confirmed" },
  { patient: "Sarah Lee", doctor: "Dr. Lisa Thompson", department: "Dermatology", time: "3:30 PM", status: "Cancelled" },
  { patient: "Alex Johnson", doctor: "Dr. David Kumar", department: "Oncology", time: "4:00 PM", status: "Confirmed" },
];
