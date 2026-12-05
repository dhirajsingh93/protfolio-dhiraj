import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Project Images
import hms from "../assets/projects-pic/hms.png";
import hms4 from "../assets/projects-pic/hms4.png";
import soloFitness from "../assets/projects-pic/fitness.png";
import neoGym from "../assets/projects-pic/neo-gym.png";
import weather from "../assets/projects-pic/weather.png";
import calculator from "../assets/projects-pic/calculator.png";
import techpilot from "../assets/projects-pic/techpilot.png";
import vkEngineers from "../assets/projects-pic/vk-engineers.png";
import umadeepSchool from "../assets/projects-pic/umadeep-school.png";
import upadhyay from "../assets/projects-pic/upadhyay.png";


import {
  ArrowUpRight,
  Github,
  Sparkles,
  BriefcaseBusiness,
  Atom,
  Server,
  Database,
  Palette,
  FileCode2,
  Braces,
  Cloud,
  Globe,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Shield,
  MessageSquare,
  Dumbbell,
  Calculator as CalcIcon,
  Gamepad2,
  Maximize2,
  Flame,
  Check,
} from "lucide-react";

/* =========================================================
   PROJECT DATA (100% identical to original + icons & meta)
========================================================= */

const allProjects = [
  {
    id: "hms",
    number: "01",
    category: "Full-Stack Application",
    title: "Hospital Management System",
    description:
      "A complete healthcare management platform designed for managing doctors, patients, appointments, authentication, dashboards and healthcare operations.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
    type: "Full-Stack • MERN • Dashboard",
    image: hms,
    images: [hms, hms4],
    github: "#",
    live: "#",
    icon: Shield,
    group: "featured",
    featured: true,
  },
  {
    id: "upadhyay-rubber-industries",
    number: "02",
    title: "Upadhyay Rubber Industries",
    category: "Client Project",
    description:
      "A professional business website developed for a rubber manufacturing company to showcase products, services and provide an easy way for potential customers to connect.",
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind"],
    type: "Client Work • Business",
    image: upadhyay,
    images: [upadhyay],
    github: "https://github.com/dhirajsingh93/Upadhyay-Rubber-Industries",
    live: "https://upadhyayrubberindustries.in/",
    icon: MessageSquare,
    group: "client",
    featured: false,
  },
  
  {
    id: "vk-engineers",
    number: "03",
    title: "VK Engineers",
    category: "Client Project",
    description:
      "A professional engineering business website created to showcase services, company information and provide an easy way for potential customers to connect and reach out.",
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind"],
    type: "Client Work • Business",
    image: vkEngineers,
    images: [vkEngineers],
    github: "https://github.com/Aadi0427/vk-Engineer",
    live: "https://vkengineer.com/",
    icon: MessageSquare,
    group: "client",
    featured: false,
  },
  {
    id: "umadeep-school",
    number: "04",
    title: "Umadeep School",
    category: "Client Project",
    description:
      "A modern educational website developed for a school to present important information, facilities and services while making it easy for visitors to connect with the institution.",
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind"],
    type: "Client Work • Education",
    image: umadeepSchool,
    images: [umadeepSchool],
    github: "https://github.com/dhirajsingh93/Umadeep-Convent-School",
    live: "https://umadeepconventschool.com/",
    icon: BriefcaseBusiness,
    group: "client",
    featured: false,
  },
  {
    id: "solo-fitness",
    number: "05",
    title: "Solo Fitness",
    category: "RPG Fitness System",
    description:
      "An RPG-inspired fitness tracker with daily quests, XP progression, levels, streaks, boss battles and punishment mechanics.",
    technologies: ["HTML", "CSS", "JavaScript"],
    type: "Frontend • JavaScript",
    image: soloFitness,
    images: [soloFitness],
    github: "#",
    live: "#",
    icon: Dumbbell,
    group: "other",
    featured: false,
  },
  {
    id: "neo-gym",
    number: "06",
    title: "NEO GYMM",
    category: "Modern Fitness Website",
    description:
      "A modern responsive gym website focused on strong visuals, fitness content, smooth interactions and an engaging user experience.",
    technologies: ["HTML", "CSS", "JavaScript"],
    type: "Frontend • UI/UX",
    image: neoGym,
    images: [neoGym],
    github: "#",
    live: "#",
    icon: Flame,
    group: "other",
    featured: false,
  },
  {
    id: "weather-app",
    number: "07",
    title: "Weather App",
    category: "Real-Time Weather",
    description:
      "A responsive weather application that fetches live weather information and presents important weather details through a clean interface.",
    technologies: ["HTML", "CSS", "JavaScript", "API"],
    type: "Frontend • API",
    image: weather,
    images: [weather],
    github: "#",
    live: "#",
    icon: Cloud,
    group: "other",
    featured: false,
  },
  {
    id: "calculator",
    number: "08",
    title: "Calculator",
    category: "Interactive Calculator",
    description:
      "A clean and responsive calculator built with JavaScript featuring interactive controls and a simple user-friendly interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    type: "Frontend • JavaScript",
    image: calculator,
    images: [calculator],
    github: "#",
    live: "#",
    icon: CalcIcon,
    group: "other",
    featured: false,
  },
  {
    id: "techpilot",
    number: "09",
    title: "TechPilot",
    category: "Gaming Product Showcase",
    description:
      "A modern gaming gear website featuring a bold dark interface, product showcase sections and a responsive experience.",
    technologies: ["HTML", "CSS", "JavaScript"],
    type: "Frontend • Gaming UI",
    image: techpilot,
    images: [techpilot],
    github: "#",
    live: "#",
    icon: Gamepad2,
    group: "other",
    featured: false,
  },
];

/* =========================================================
   CATEGORY TABS
========================================================= */

const CATEGORIES = [
  { id: "all", label: "All Projects", count: 9 },
  { id: "client-featured", label: "Client & Featured", count: 3 },
  { id: "other", label: "Creative & Web", count: 5 },
];

/* =========================================================
   TECHNOLOGY ICONS
========================================================= */

const techIcons = {
  React: {
    icon: Atom,
    color: "text-cyan-400",
  },
  "Node.js": {
    icon: Server,
    color: "text-green-400",
  },
  Express: {
    icon: Server,
    color: "text-zinc-300",
  },
  MongoDB: {
    icon: Database,
    color: "text-green-500",
  },
  Tailwind: {
    icon: Palette,
    color: "text-cyan-400",
  },
  HTML: {
    icon: FileCode2,
    color: "text-orange-400",
  },
  CSS: {
    icon: Palette,
    color: "text-blue-400",
  },
  JavaScript: {
    icon: Braces,
    color: "text-yellow-400",
  },
  API: {
    icon: Cloud,
    color: "text-purple-400",
  },
};

/* =========================================================
   TECH BADGES
========================================================= */

function TechBadges({ technologies, compact = false }) {
  if (!technologies || !technologies.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
      {technologies.map((tech) => {
        const data = techIcons[tech] || {
          icon: Globe,
          color: "text-zinc-400",
        };
        const Icon = data.icon;

        return (
          <span
            key={tech}
            className={`
              inline-flex items-center gap-1.5 rounded-md border
              border-white/[0.08] bg-white/[0.035]
              ${compact ? "px-2 py-1 text-[11px]" : "px-2.5 py-1 text-xs"}
              font-medium text-zinc-300 transition-colors
              hover:border-white/20 hover:bg-white/[0.08] hover:text-white
            `}
          >
            <Icon size={compact ? 12 : 13} strokeWidth={1.8} className={data.color} />
            {tech}
          </span>
        );
      })}
    </div>
  );
}

/* =========================================================
   PROJECT BUTTONS (Minimalist Monochrome Luxury Styling)
========================================================= */

function ProjectButtons({ github, live, onOpenDetails }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Live Demo - High-contrast white button */}
      <a
        href={live}
        target={live !== "#" ? "_blank" : undefined}
        rel="noreferrer"
        className="
          group inline-flex items-center gap-1.5 rounded-lg
          bg-white px-3.5 py-2 text-xs font-semibold text-black
          shadow-sm shadow-white/10 transition-all duration-200
          hover:bg-zinc-200 active:scale-95
        "
        onClick={(e) => {
          if (live === "#") {
            e.preventDefault();
            if (onOpenDetails) onOpenDetails();
          }
        }}
      >
        <span>Live Demo</span>
        <ArrowUpRight
          size={14}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>

      {/* Code - Dark glass outline button */}
      <a
        href={github}
        target={github !== "#" ? "_blank" : undefined}
        rel="noreferrer"
        className="
          inline-flex items-center gap-1.5 rounded-lg border
          border-white/[0.12] bg-white/[0.04] px-3 py-2 text-xs
          font-medium text-zinc-300 transition-all duration-200
          hover:border-white/25 hover:bg-white/[0.08] hover:text-white
          active:scale-95
        "
        onClick={(e) => {
          if (github === "#") {
            e.preventDefault();
            if (onOpenDetails) onOpenDetails();
          }
        }}
      >
        <Github size={14} />
        <span>Code</span>
      </a>

      {/* Full preview trigger */}
      {onOpenDetails && (
        <button
          type="button"
          onClick={onOpenDetails}
          className="
            inline-flex items-center gap-1.5 rounded-lg border
            border-white/[0.08] bg-white/[0.02] px-2.5 py-2 text-xs
            font-medium text-zinc-400 transition-all duration-200
            hover:border-white/20 hover:bg-white/[0.06] hover:text-white
            active:scale-95
          "
          title="Open project gallery and preview"
        >
          <Maximize2 size={13} />
          <span className="hidden sm:inline">Preview</span>
        </button>
      )}
    </div>
  );
}

/* =========================================================
   PROJECT MODAL / POPUP
========================================================= */

function ProjectModal({ project, onClose }) {
  const touchStartX = useRef(null);
  const sliderImages = project?.images?.length
    ? project.images
    : project?.image
    ? [project.image]
    : [];

  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && sliderImages.length > 1) {
        setActiveImage((prev) => (prev + 1) % sliderImages.length);
      }
      if (e.key === "ArrowLeft" && sliderImages.length > 1) {
        setActiveImage(
          (prev) => (prev - 1 + sliderImages.length) % sliderImages.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, sliderImages.length]);

  if (!project) return null;

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % sliderImages.length);
  };

  const prevImage = () => {
    setActiveImage(
      (prev) => (prev - 1 + sliderImages.length) % sliderImages.length
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="
        fixed inset-0 z-[999]
        flex items-center justify-center
        bg-black/85 p-4
        backdrop-blur-xl
      "
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="
          relative
          max-h-[92vh]
          w-full max-w-5xl
          overflow-y-auto
          rounded-3xl
          border border-white/[0.12]
          bg-[#0d0d12]
          shadow-2xl shadow-black/80
        "
      >
        {/* Close Button */}
        <motion.button
          type="button"
          onClick={onClose}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="
            absolute right-4 top-4 z-40
            flex h-10 w-10 items-center justify-center
            rounded-full
            border border-white/10
            bg-black/60
            text-zinc-300
            backdrop-blur-md
            transition hover:border-white/30
            hover:text-white
          "
          aria-label="Close project"
        >
          <span className="text-xl leading-none">×</span>
        </motion.button>

        {/* Image Showcase / Slider */}
        <div
          className="relative h-[320px] overflow-hidden bg-black sm:h-[450px] lg:h-[520px] touch-pan-y"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || sliderImages.length <= 1) return;
            const endX = e.changedTouches[0].clientX;
            const diff = endX - touchStartX.current;
            if (Math.abs(diff) > 50) {
              if (diff < 0) nextImage();
              else prevImage();
            }
            touchStartX.current = null;
          }}
        >
          <motion.img
            key={sliderImages[activeImage]}
            src={sliderImages[activeImage]}
            alt={`${project.title} preview ${activeImage + 1}`}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full object-contain"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-transparent to-transparent" />

          {sliderImages.length > 1 && (
            <>
              <motion.button
                type="button"
                onClick={prevImage}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="
                  absolute left-4 top-1/2 z-20
                  flex h-11 w-11 -translate-y-1/2
                  items-center justify-center
                  rounded-full border border-white/10
                  bg-black/60 text-xl text-white
                  backdrop-blur-md hover:border-white/30
                "
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </motion.button>

              <motion.button
                type="button"
                onClick={nextImage}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="
                  absolute right-4 top-1/2 z-20
                  flex h-11 w-11 -translate-y-1/2
                  items-center justify-center
                  rounded-full border border-white/10
                  bg-black/60 text-xl text-white
                  backdrop-blur-md hover:border-white/30
                "
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </motion.button>

              <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`h-1.5 rounded-full transition-all ${
                      activeImage === index
                        ? "w-8 bg-white"
                        : "w-1.5 bg-white/40"
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>

              <div className="
                absolute bottom-5 right-5 z-20
                rounded-full border border-white/10
                bg-black/60 px-3 py-1.5
                font-mono text-[10px] text-zinc-300
                backdrop-blur-md
              ">
                {activeImage + 1} / {sliderImages.length}
              </div>
            </>
          )}
        </div>

        {/* Content Details */}
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold text-white">
              PROJECT / {project.number}
            </span>

            <span className="h-px w-8 bg-white/20" />

            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-400">
              {project.category}
            </span>
          </div>

          <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {project.title}
          </h3>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
            {project.description}
          </p>

          <div className="my-7 h-px bg-white/[0.08]" />

          <TechBadges technologies={project.technologies} />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-zinc-500 font-mono">{project.type}</span>

            <ProjectButtons
              github={project.github}
              live={project.live}
              onOpenDetails={null}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* =========================================================
   MAIN PROJECTS COMPONENT
========================================================= */

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeProjectId, setActiveProjectId] = useState("01");
  const [selectedModalProject, setSelectedModalProject] = useState(null);

  // Filter projects based on chosen tab
  const visibleProjects = useMemo(() => {
    if (selectedCategory === "client-featured") {
      return allProjects.filter(
        (p) => p.group === "featured" || p.group === "client"
      );
    }
    if (selectedCategory === "other") {
      return allProjects.filter((p) => p.group === "other");
    }
    return allProjects;
  }, [selectedCategory]);

  // Keep active project valid when category changes
  useEffect(() => {
    const exists = visibleProjects.some((p) => p.number === activeProjectId);
    if (!exists && visibleProjects.length > 0) {
      setActiveProjectId(visibleProjects[0].number);
    }
  }, [visibleProjects, activeProjectId]);

  // Navigation handlers
  const currentIndex = visibleProjects.findIndex(
    (p) => p.number === activeProjectId
  );

  const handlePrev = useCallback(() => {
    if (visibleProjects.length === 0) return;
    const prevIdx =
      (currentIndex - 1 + visibleProjects.length) % visibleProjects.length;
    setActiveProjectId(visibleProjects[prevIdx].number);
  }, [currentIndex, visibleProjects]);

  const handleNext = useCallback(() => {
    if (visibleProjects.length === 0) return;
    const nextIdx = (currentIndex + 1) % visibleProjects.length;
    setActiveProjectId(visibleProjects[nextIdx].number);
  }, [currentIndex, visibleProjects]);

  // Keyboard navigation for desktop accordion
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedModalProject) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedModalProject, handlePrev, handleNext]);

  return (
    <section
      id="projects"
      className="
        relative
        overflow-hidden
        bg-[#050505]
        px-4
        py-24
        sm:px-6
        lg:px-10
        xl:px-14
      "
    >
      {/* Background Ambience (Deep Pitch-Black Studio aesthetic) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-white/[0.015] blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[600px] rounded-full bg-white/[0.01] blur-[120px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl">
        {/* ================= HEADER ================= */}
        <div className="mb-10 sm:mb-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              {/* Category Subtitle */}
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-xs font-semibold tracking-wider text-[#FF9A3D]">
                  05 — PROJECTS
                </span>
                
              </div>

              {/* Title */}
              <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Selected <span className="text-zinc-400">Work</span>
              </h2>

              {/* Subtitle */}
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                A collection of applications, experiments and real-world client
                projects I've built while developing my skills.
              </p>
            </div>

            {/* Filter Pills & Nav Arrows */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Category Pills */}
              <div className="inline-flex rounded-full border border-white/[0.08] bg-[#0d0d12] p-1">
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`
                        relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300
                        ${
                          isActive
                            ? "bg-white text-black shadow-sm"
                            : "text-zinc-400 hover:text-white"
                        }
                      `}
                    >
                      {cat.label}
                      <span
                        className={`ml-1.5 text-[10px] font-mono ${
                          isActive ? "text-zinc-700" : "text-zinc-500"
                        }`}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Arrow controls (Desktop) */}
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-[#0d0d12] text-zinc-400 transition hover:border-white/20 hover:text-white active:scale-95"
                  aria-label="Previous project"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-[#0d0d12] text-zinc-400 transition hover:border-white/20 hover:text-white active:scale-95"
                  aria-label="Next project"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            EXPANDABLE CARDS (DESKTOP / TABLET ≥ 768px)
            Matches the photo 1:1 with numbers, rounded dark cards,
            center visual showcase, bottom icons & expand interaction
        ================================================= */}
        <div className="hidden md:flex gap-3 lg:gap-4 items-stretch h-[580px] lg:h-[620px] select-none overflow-x-auto scrollbar-none pb-2">
          {visibleProjects.map((project) => {
            const isExpanded = project.number === activeProjectId;
            const ProjectIcon = project.icon || Shield;

            return (
              <div
                key={project.number}
                onClick={() => setActiveProjectId(project.number)}
                onMouseEnter={() => setActiveProjectId(project.number)}
                className={`
                  group relative overflow-hidden rounded-[28px] lg:rounded-[32px]
                  cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
                  ${
                    isExpanded
                      ? "flex-[3.8] lg:flex-[4.2] min-w-[340px] lg:min-w-[480px] border border-white/25 bg-[#0e0e14] shadow-[0_0_50px_rgba(0,0,0,0.95)]"
                      : "flex-1 min-w-[64px] lg:min-w-[80px] max-w-[100px] border border-white/[0.08] bg-[#0a0a0e] hover:border-white/20 hover:bg-[#0c0c12]"
                  }
                `}
              >
                {/* ---------------- COLLAPSED VIEW ---------------- */}
                {!isExpanded && (
                  <div className="flex h-full flex-col justify-between items-center py-7 px-2">
                    {/* Number on Top */}
                    <span className="font-mono text-xs font-bold text-zinc-400 transition-colors group-hover:text-white">
                      {project.number}
                    </span>

                    {/* Masked Preview in Center */}
                    <div className="relative my-auto flex h-[360px] w-full items-center justify-center overflow-hidden rounded-xl">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover opacity-30 grayscale-[40%] transition-all duration-500 group-hover:scale-105 group-hover:opacity-75 group-hover:grayscale-0"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0e] via-transparent to-[#0a0a0e]" />
                    </div>

                    {/* Minimalist Icon on Bottom */}
                    <div className="text-zinc-500 transition-all duration-300 group-hover:text-white group-hover:scale-110">
                      <ProjectIcon size={18} strokeWidth={1.8} />
                    </div>
                  </div>
                )}

                {/* ---------------- EXPANDED VIEW ---------------- */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="flex h-full flex-col justify-between p-6 sm:p-7 lg:p-8"
                  >
                    {/* Top Row: Number, Category & Modal Trigger */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-base font-bold text-white tracking-wider">
                          {project.number}
                        </span>

                        <span className="h-1.5 w-1.5 rounded-full bg-white/40" />

                        <span className="rounded-full border border-white/[0.1] bg-white/[0.05] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-300">
                          {project.category}
                        </span>

                        {project.featured && (
                          <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-200">
                            <Sparkles size={11} />
                            FEATURED
                          </span>
                        )}
                      </div>

                      {/* Modal Expand Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedModalProject(project);
                        }}
                        className="
                          flex h-8 w-8 items-center justify-center
                          rounded-full border border-white/10 bg-white/5
                          text-zinc-400 transition hover:border-white/30 hover:text-white
                        "
                        title="View full gallery & details"
                        aria-label="Open full preview"
                      >
                        <Maximize2 size={13} />
                      </button>
                    </div>

                    {/* Center Image Showcase (Large Visual Asset like in photo) */}
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedModalProject(project);
                      }}
                      className="
                        group/img relative my-2 flex flex-1 items-center justify-center
                        overflow-hidden rounded-2xl border border-white/[0.08]
                        bg-black/70 p-4 transition-all duration-500
                        hover:border-white/20
                      "
                    >
                      {/* Ambient Dark Sheen */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/[0.03] via-transparent to-white/[0.02]" />

                      <img
                        src={project.image}
                        alt={project.title}
                        className="
                          max-h-[230px] sm:max-h-[260px] lg:max-h-[280px] w-full
                          object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]
                          transition-transform duration-700 ease-out group-hover/img:scale-105
                        "
                      />

                      {/* Subtle Floating Type Badge */}
                      <div className="absolute bottom-3 left-3 rounded-full border border-white/10 bg-black/60 px-3 py-1 font-mono text-[10px] text-zinc-400 backdrop-blur-md">
                        {project.type}
                      </div>
                    </div>

                    {/* Bottom Details Row */}
                    <div className="pt-2">
                      <div className="mb-2">
                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2 max-w-2xl">
                          {project.description}
                        </p>
                      </div>

                      {/* Divider */}
                      <div className="my-3 h-px bg-white/[0.08]" />

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        {/* Technologies */}
                        <TechBadges
                          technologies={project.technologies}
                          compact={true}
                        />

                        {/* Action Buttons */}
                        <ProjectButtons
                          github={project.github}
                          live={project.live}
                          onOpenDetails={() => setSelectedModalProject(project)}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* =================================================
            MOBILE ACCORDION (< 768px)
            Sleek touch-friendly vertical expandable cards
        ================================================= */}
        <div className="flex flex-col gap-3 md:hidden">
          {visibleProjects.map((project) => {
            const isExpanded = project.number === activeProjectId;
            const ProjectIcon = project.icon || Shield;

            return (
              <div
                key={project.number}
                className={`
                  overflow-hidden rounded-2xl border transition-all duration-300
                  ${
                    isExpanded
                      ? "border-white/25 bg-[#0e0e14] shadow-lg shadow-black/80"
                      : "border-white/[0.08] bg-[#0a0a0e]"
                  }
                `}
              >
                {/* Header (Always Visible) */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveProjectId(
                      isExpanded ? null : project.number
                    )
                  }
                  className="flex w-full items-center justify-between p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-white">
                      {project.number}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {project.title}
                      </h4>
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <ProjectIcon size={16} className="text-zinc-500" />
                    <ChevronDown
                      size={16}
                      className={`text-zinc-400 transition-transform duration-300 ${
                        isExpanded ? "rotate-180 text-white" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Collapsible Content */}
                {isExpanded && (
                  <div className="border-t border-white/[0.08] p-4 pt-3">
                    {/* Image */}
                    <div
                      onClick={() => setSelectedModalProject(project)}
                      className="relative mb-3 flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-black/60 p-2"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <p className="text-xs leading-relaxed text-zinc-400 mb-3">
                      {project.description}
                    </p>

                    <div className="mb-4">
                      <TechBadges
                        technologies={project.technologies}
                        compact={true}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                      <span className="text-[10px] font-mono text-zinc-500">
                        {project.type}
                      </span>
                      <ProjectButtons
                        github={project.github}
                        live={project.live}
                        onOpenDetails={() => setSelectedModalProject(project)}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* =================================================
            BOTTOM COMING SOON INDICATOR
        ================================================= */}
        <div className="mt-14 flex items-center justify-center">
          <div className="flex items-center gap-3 text-xs text-zinc-600 font-mono">
            <span className="h-px w-10 bg-white/[0.06]" />
            <span>MORE COMING SOON</span>
            <span className="h-px w-10 bg-white/[0.06]" />
          </div>
        </div>
      </div>

      {/* Fullscreen Slider Modal */}
      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </section>
  );
}
