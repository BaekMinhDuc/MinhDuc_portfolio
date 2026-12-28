import type { LucideIcon } from "lucide-react";
import {
  Award,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Eye,
  GraduationCap,
  Languages,
  Mail,
  Mic,
  Radar,
  Wrench,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  id: string;
};

export type Highlight = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type TimelineEntry = {
  company: string;
  role: string;
  period: string;
  type: string;
  description: string[];
};

export type Education = {
  school: string;
  degree: string;
  period: string;
  focus: string;
};

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

export type Project = {
  title: string;
  period: string;
  role?: string;
  event?: string;
  description: string;
  problem?: string;
  contribution?: string;
  result?: string;
  technical?: string[];
  tools?: string[];
  highlights?: string[];
  icon?: LucideIcon;
};

export type ResearchItem = {
  title: string;
  category: string;
  metric: string;
  metricLabel: string;
  focus: string;
  badge?: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
};

export type AwardEntry = {
  title: string;
  date: string;
  achievement: string;
  project?: string;
  description?: string;
  icon: LucideIcon;
};

export type FeaturedCertificate = {
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  pdf: string;
};

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
};

export const portfolio = {
  personal: {
    name: "Ngo Pham Minh Duc",
    headline: "Ngo Pham Minh Duc",
    mainTitle: "AI Engineer",
    roleLine: "AI Engineer | AI Researcher",
    titles: [
      "AI Engineer",
      "AI Researcher",
      "Edge AI Engineer",
      "Computer Vision Engineer",
      "Speech AI Researcher",
    ],
    intro:
      "Building and optimizing AI models for real-time deployment on edge devices.",
    email: "mcminhduc2004@gmail.com",
    github: "https://github.com/BaekMinhDuc",
    linkedin: "https://www.linkedin.com/in/baekminhduc",
    cv: "/Ngo_Pham_Minh_Duc_CV.pdf",
  },
  nav: [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Research", href: "#research", id: "research" },
    { label: "Awards", href: "#awards", id: "awards" },
    { label: "Contact", href: "#contact", id: "contact" },
  ] satisfies NavItem[],
  about:
    "My work covers camera-based behavior analysis, object detection, face recognition, and Vietnamese speech recognition. I focus on model optimization and deployment on edge devices and AIoT systems.",
  highlights: [
    {
      title: "Edge AI Deployment",
      description:
        "Compressing models and running them on NVIDIA Jetson and Qualcomm NPUs.",
      icon: Cpu,
    },
    {
      title: "Computer Vision",
      description:
        "Object detection, face recognition, person search, and video analytics.",
      icon: Eye,
    },
    {
      title: "Speech AI",
      description:
        "Vietnamese ASR, speaker recognition, diarization, and speech translation.",
      icon: Mic,
    },
    {
      title: "Real-time Inference",
      description:
        "Parallel pipelines for cameras and audio with low, stable latency.",
      icon: Radar,
    },
  ] satisfies Highlight[],
  experience: [
    {
      company: "HANET TECHNOLOGY JSC - G-Group Technology Corporation",
      role: "AI Engineer",
      period: "05/2026 - Present",
      type: "Industry",
      description: [
        "Developed end-to-end AI vision systems for security and enterprise operations on 200+ live camera streams.",
        "Compressed models to run 14 AI tasks at 30 FPS on Jetson Orin NX, and deployed models on Qualcomm devices.",
        "Applied VLMs and NVIDIA VSS to build AI agents that retrieve and report violations in surveillance video.",
      ],
    },
    {
      company: "EDABK - Hanoi University of Science and Technology",
      role: "AI Researcher",
      period: "03/2025 - Present",
      type: "Research",
      description: [
        "Member of the AI research group and AI/ML training team.",
        "Conducted applied Machine Learning and Computer Vision research.",
        "Developed algorithms, optimized models, and prototyped AIoT systems.",
      ],
    },
  ] satisfies TimelineEntry[],
  education: {
    school: "Hanoi University of Science and Technology",
    degree:
      "Bachelor's Degree in Electronics and Telecommunications Engineering",
    period: "10/2022 - 08/2026",
    focus: "Smart Embedded Systems & IoT",
  } satisfies Education,
  skillGroups: [
    {
      title: "Programming Languages",
      icon: Code2,
      skills: ["C/C++", "Python", "CUDA"],
    },
    {
      title: "AI / ML",
      icon: BrainCircuit,
      skills: [
        "Deep Learning",
        "Model Optimization",
        "Face Recognition",
        "Speech Recognition",
        "VLMs",
      ],
    },
    {
      title: "Edge Deployment",
      icon: Cpu,
      skills: [
        "TensorRT",
        "DeepStream",
        "Triton Inference Server",
        "Qualcomm AI Runtime",
      ],
    },
    {
      title: "Frameworks & Tools",
      icon: Wrench,
      skills: [
        "PyTorch",
        "OpenCV",
        "ONNX",
        "NumPy",
        "CUDA Toolkit",
        "Docker",
        "Linux",
        "Git",
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      title: "Real-Time Vietnamese–English Speech Translation on Qualcomm NPU",
      period: "07/2026 - Present",
      role: "AI Engineer",
      event: "EDABK Lab team project",
      icon: Languages,
      description:
        "Two-way voice translation for face-to-face conversations, running fully offline on a Qualcomm QCS6490 device.",
      problem:
        "Run speech recognition, an LLM translator, and speech synthesis together on one Hexagon V68 NPU with 8 GB of RAM and no network.",
      contribution:
        "Quantized and deployed the ASR, Qwen3-0.6B, and TTS models to the NPU, and built the streaming pipeline that connects them.",
      result:
        "Translated speech starts about 1.6 s on average after the speaker stops, with live captions while they talk.",
      technical: [
        "Streaming ASR",
        "LLM Translation",
        "Text-to-Speech",
        "W8A16 Quantization",
      ],
      tools: ["Qualcomm QAIRT", "Hexagon NPU", "C++", "Python"],
    },
    {
      title: "Optimized AI Models for Banking Operations",
      period: "09/2025 - 12/2025",
      role: "AI Engineer",
      description:
        "Object detection and face recognition for real-time banking camera systems on edge devices.",
      problem:
        "Run accurate detection and recognition within edge-device compute limits.",
      contribution:
        "Compressed models and prepared ONNX/TensorRT deployment pipelines.",
      result:
        "Kept 8 camera streams at 20–25 FPS while reducing computational cost.",
      technical: ["Pruning", "Knowledge Distillation", "Edge AI Optimization"],
      tools: ["PyTorch", "TensorRT", "ONNX", "OpenCV", "NVIDIA Jetson"],
    },
  ] satisfies Project[],
  research: [
    {
      title: "Civil Intelligent Sensing System",
      category: "Computer Vision",
      metric: "60 cameras",
      metricLabel: "15–20 FPS each · One Jetson AGX Orin",
      focus: "43rd HUST Student Scientific Research Conference | 05/2026",
      description:
        "Led a team of five building a real-time urban monitoring system. Developed the VLM stage that monitors scenes and verifies whether each reported event is a real violation.",
      tags: ["Jetson AGX Orin", "VLMs", "Attribute-based Person Search"],
      icon: Eye,
    },
    {
      title:
        "Efficient Vietnamese Multi-Speaker Speech and Voice Recognition on Edge Devices",
      category: "Speech AI",
      metric: "4.36% WER",
      metricLabel: "VIVOS test set · RTF 0.033",
      focus: "43rd HUST Student Scientific Research Conference | 05/2026",
      badge: "Graduation Thesis",
      description:
        "Built a real-time Vietnamese ASR system with speaker recognition and diarization on Jetson Orin Nano 8GB. WER is 13.34% on VLSP 2020 Task 1 and 19.56% on VietMed.",
      tags: [
        "Vietnamese ASR",
        "Speaker Recognition",
        "Speaker Diarization",
        "Edge Inference",
      ],
      icon: Mic,
    },
    {
      title: "Multi-Camera Face Detection on CPU-Only Systems",
      category: "Model Optimization",
      metric: "12 camera streams",
      metricLabel: "10 FPS · CPU-only inference",
      focus: "42nd HUST Student Scientific Research Conference | 05/2025",
      description:
        "Compressed YOLOv3 and optimized video decoding for multi-camera face detection on CPU.",
      tags: ["YOLOv3 Compression", "CPU-only Inference"],
      icon: ShieldCheck,
    },
  ] satisfies ResearchItem[],
  awards: [
    {
      title: "HUST Graduation Thesis Defense 2025.2",
      date: "07/2026",
      achievement: "Best Thesis of the Defense Committee",
      project:
        "Efficient Vietnamese Multi-Speaker Speech and Voice Recognition on Edge Devices",
      description:
        "Awarded Best Thesis by the defense committee at the School of Electrical and Electronic Engineering.",
      icon: GraduationCap,
    },
    {
      title: "43rd HUST Student Research Conference",
      date: "05/2026",
      achievement: "First Prize - AI Applications Track",
      project: "Civil Intelligent Sensing System",
      description:
        "Won First Prize in the AI Applications Track with the project Civil Intelligent Sensing System.",
      icon: Award,
    },
    {
      title: "2026 Best AI Awards, Taiwan",
      date: "04/2026",
      achievement: "Finalist - AI Application, International Company Category",
      project: "Civil Intelligent Sensing System",
      description:
        "Selected as a finalist in the AI Application, International Company category with the project Civil Intelligent Sensing System.",
      icon: Trophy,
    },
    {
      title: "Vietnam Electronic Design Contest 2025",
      date: "11/2025",
      achievement: "Top 5 in the Northern Region",
      project: "Smart Urban Monitoring Using Edge Computing Technology",
      description:
        "Achieved Top 5 in the Northern Region with an edge-computing urban monitoring project.",
      icon: Award,
    },
  ] satisfies AwardEntry[],
  featuredCertificates: [
    {
      title: "Best Thesis of the Defense Committee",
      date: "07/2026",
      issuer: "School of Electrical and Electronic Engineering, HUST",
      description:
        "Best thesis of the graduation defense committee, semester 2025.2.",
      image: "/certificates/best-thesis.jpg",
      pdf: "/certificates/best-thesis.pdf",
    },
    {
      title: "First Prize Student Research Award",
      date: "05/2026",
      issuer: "Hanoi University of Science and Technology",
      description:
        "First Prize for Civil Intelligent Sensing System at the university-level student research award.",
      image: "/certificates/research-award.jpg",
      pdf: "/certificates/research-award.pdf",
    },
    {
      title: "Civil Intelligent Sensing System Certificate",
      date: "05/2026",
      issuer: "43rd HUST Student Research Conference",
      description:
        "Certificate for the Civil Intelligent Sensing System research project.",
      image: "/certificates/civil-sensing-certificate.jpg",
      pdf: "/certificates/civil-sensing-certificate.pdf",
    },
    {
      title: "Voice Recognition on Edge Devices Certificate",
      date: "05/2026",
      issuer: "43rd HUST Student Research Conference",
      description:
        "Certificate for efficient Vietnamese multi-speaker speech and voice recognition on edge devices.",
      image: "/certificates/voice-recognition-certificate.jpg",
      pdf: "/certificates/voice-recognition-certificate.pdf",
    },
    {
      title: "2026 Best AI Awards Finalist",
      date: "04/2026",
      issuer: "Ministry of Economic Affairs, Taiwan",
      description:
        "Finalist certificate in the AI Application / International Company category for the Civil Intelligent Sensing System.",
      image: "/certificates/best-ai-awards-taiwan.jpg",
      pdf: "/certificates/best-ai-awards-taiwan.pdf",
    },
    {
      title: "42nd HUST Student Research Conference",
      date: "06/2025",
      issuer: "Hanoi University of Science and Technology",
      description:
        "Certificate of participation in the 42nd Student Research Conference with CPU-only multi-camera face detection research.",
      image: "/certificates/student-research-conference-42.jpg",
      pdf: "/certificates/student-research-conference-42.pdf",
    },
  ] satisfies FeaturedCertificate[],
  contacts: [
    {
      label: "Email",
      value: "mcminhduc2004@gmail.com",
      href: "mailto:mcminhduc2004@gmail.com",
      icon: Mail,
    },
    {
      label: "GitHub",
      value: "github.com/BaekMinhDuc",
      href: "https://github.com/BaekMinhDuc",
      icon: Code2,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/baekminhduc",
      href: "https://www.linkedin.com/in/baekminhduc",
      icon: BriefcaseBusiness,
    },
  ] satisfies ContactLink[],
  quickFacts: [
    {
      label: "Degree",
      value: "Electronics & Telecommunications",
      icon: GraduationCap,
    },
    {
      label: "Research",
      value: "HUST Student Scientific Research",
      icon: Sparkles,
    },
    { label: "Focus", value: "Smart Embedded Systems & IoT", icon: Sparkles },
    {
      label: "Current",
      value: "AI Engineer and AI Researcher",
      icon: BadgeCheck,
    },
  ],
};
