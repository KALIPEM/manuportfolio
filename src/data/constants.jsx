import {
    Briefcase,
    MapPin,
    Users,
    Activity,
    Zap,
    TrendingUp,
} from 'lucide-react';
import React from 'react';

export const OWNER = {
    name: "Manu Narayanan",
    tagline: "Regional Operations Leader | Systems Thinker | Energy Retail Expert",
    location: "Kerala, India",
    email: "manunarayanem@gmail.com",
    phone: "+91 7306582010",
    summary: "Strategic Operations Leader with 1.5+ years of experience managing large-scale fuel retail operations, logistics systems, and high-performance teams across southern India.",
    linkedin: "https://linkedin.com/in/manunarayanan" // Placeholder based on resume
};

export const NAV_ITEMS = [
    { label: "Home", href: "#home" },
    { label: "Experience", href: "#experience" },
    { label: "Competencies", href: "#core-competencies" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" }
];

export const HERO_STATS = [
    { label: "Retail Outlets", value: "11", note: "Managed in 3 Districts" },
    { label: "Safety Growth", value: "93%", note: "Up from 59% (KPI)" },
    { label: "Team Size", value: "200+", note: "Staff & Partners" }
];

export const COMPETENCIES = [
    { title: "Retail Operations", desc: "Multi-outlet strategy & vendor engagement", icon: <MapPin className="w-6 h-6" /> },
    { title: "Team Leadership", desc: "Hiring, SOP training & culture building", icon: <Users className="w-6 h-6" /> },
    { title: "Process Optimization", desc: "SOP reengineering & cost control", icon: <Activity className="w-6 h-6" /> },
    { title: "Stakeholder Mgmt", desc: "Conflict resolution & field relations", icon: <Briefcase className="w-6 h-6" /> },
    { title: "Regional Expansion", desc: "Commissioning & strategic release", icon: <TrendingUp className="w-6 h-6" /> },
    { title: "Digital Enablement", desc: "Automation & dashboarding", icon: <Zap className="w-6 h-6" /> }
];

export const EXPERIENCE = [
    {
        role: "Manager – Operations & Sales",
        company: "Jio BP (Reliance BP Mobility Limited)",
        location: "Kerala, India",
        period: "2023 – 2024",
        highlights: [
            "Operated 11 retail outlets across Thiruvananthapuram, Kollam, and Alappuzha.",
            "Managed 200+ staff members, ensuring SOP adherence through audits and mentoring.",
            "Boosted safety compliance from ~59–75% to 93% via SOPs and emergency protocols.",
            "Deployed automated SOP models for daily operations and fault detection.",
            "Resolved channel partner conflicts and improved regional operational harmony.",
            "Released failing retail outlets and commissioned new, tech-forward units."
        ],
        tags: ["Multi-outlet Ops", "SOP Automation", "Safety Compliance"]
    },
    {
        role: "Project Manager",
        company: "GoStart, Mumbai",
        location: "Mumbai, India",
        period: "2021 – 2023",
        highlights: [
            "Coordinated projects for early-stage startups in an accelerator environment.",
            "Handled sprint execution, team workflows, and resource planning.",
            "Worked closely with founders to align operations with growth goals."
        ],
        tags: ["Startup Ops", "Project Mgmt", "Agile"]
    },
    {
        role: "Founder",
        company: "AI Biotech Startup",
        location: "India",
        period: "2020 – 2022",
        highlights: [
            "Built a hospital-grade AI health record platform with 1000+ users.",
            "Managed backend architecture, compliance, and onboarding.",
            "Designed HIPAA-compliant outpatient care workflows and data models."
        ],
        tags: ["Healthcare Tech", "AI Systems", "Product"]
    }
];

export const PROJECTS = [
    {
        title: "Hospital-grade AI Health Record Platform",
        role: "Founder & Architect",
        desc: "Built a compliant AI-powered platform to manage outpatient records, automate documentation, and enable analytics for 1000+ users.",
        tags: ["Product", "AI"]
    },
    {
        title: "Multi-Outlet SOP Automation",
        role: "Operations Lead",
        desc: "Designed digital SOP checklists, fault-detection triggers, and reporting flows to standardize execution across 11 fuel retail outlets.",
        tags: ["Operations", "Automation"]
    },
    {
        title: "Channel Partner Turnaround",
        role: "Regional Manager",
        desc: "Revived 3 disrupted retail outlets by addressing channel partner conflicts, aligning KPIs, and resetting operational norms.",
        tags: ["Strategy", "Conflict Resolution"]
    }
];

export const EDUCATION = [
    {
        degree: "MBA – Marketing & Energy Management",
        institution: "Rajiv Gandhi Institute of Petroleum Technology",
        period: "2022 – 2024",
        details: "Thesis: Tesla Inc.'s Role in the Global Energy Transition. Focused on energy markets & strategy."
    },
    {
        degree: "B.Sc. Biotechnology",
        institution: "Amrita Vishwa Vidyapeetham",
        period: "2016 – 2019",
        details: "Foundation in biological systems, research methods, and computational analysis."
    }
];
