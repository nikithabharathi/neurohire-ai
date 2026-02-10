import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  Brain,
  MessageSquare,
  GraduationCap,
  FileText,
  PlusCircle,
  Home,
  LogOut,
  Calendar,
  CheckSquare,
  Sun,
  Moon,
  ChevronRight,
  User,
  Building2,
} from "lucide-react";

import ParticleBackground from "@/components/ParticleBackground";
import InternshipCard from "@/components/InternshipCard";
import ScamDetector from "@/components/ScamDetector";
import ReadinessAnalyzer from "@/components/ReadinessAnalyzer";
import MockTest from "@/components/MockTest";
import ResumeBuilder from "@/components/ResumeBuilder";
import InterviewGenerator from "@/components/InterviewGenerator";
import PostInternship from "@/components/PostInternship";
import Logo from "@/components/Logo";
import { getInternships } from "../api";

type View =
  | "home"
  | "scam"
  | "readiness"
  | "interview"
  | "mock"
  | "resume"
  | "post";

interface Internship {
  _id: string;
  title: string;
  companyName: string;
  location: string;
  duration: string;
  stipend: string;
}

const Dashboard = ({ role }: { role: "student" | "company" }) => {
  const navigate = useNavigate();

  const [view, setView] = useState<View>("home");
  const [darkMode, setDarkMode] = useState(true);
  const [internships, setInternships] = useState<Internship[]>([]);
  const [appliedInternships, setAppliedInternships] = useState<string[]>([]);

  const toggleDark = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  const fetchInternships = () => {
    getInternships().then((data) => {
      if (Array.isArray(data)) setInternships(data);
    });
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  const handleApply = (title: string) => {
    if (!appliedInternships.includes(title)) {
      setAppliedInternships((p) => [...p, title]);
    }
  };

  const navItems = [
    { id: "scam" as View, label: "Scam Detection", icon: Shield },
    { id: "readiness" as View, label: "Readiness Analyzer", icon: Brain },
    { id: "interview" as View, label: "Interview Questions", icon: MessageSquare },
    { id: "mock" as View, label: "Mock Test", icon: GraduationCap },
    { id: "resume" as View, label: "Resume Builder", icon: FileText },
  ];

  if (role === "company") {
    navItems.push({ id: "post", label: "Post Internship", icon: PlusCircle });
  }

  return (
    <div className="min-h-screen bg-background relative">
      <ParticleBackground />

      <div className="relative z-10 flex h-screen overflow-hidden">
        {/* SIDEBAR */}
        <motion.aside
          className="w-64 border-r border-border bg-card/80 backdrop-blur-xl flex flex-col"
          initial={{ x: -64, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-3 mb-4">
              <Logo size="sm" />
              <span className="font-display text-sm font-bold neon-text">
              NEURO HIRE
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-neon" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {role === "student" ? "Alex Student" : "TechCorp HR"}
                </p>
                <p className="text-xs text-muted-foreground capitalize">
                  {role}
                </p>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <button
              onClick={() => setView("home")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg ${
                view === "home"
                  ? "bg-neon/10 text-neon"
                  : "text-muted-foreground hover:bg-secondary/50"
              }`}
            >
              <Home className="w-4 h-4" />
              Dashboard
            </button>

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg ${
                  view === item.id
                    ? "bg-neon/10 text-neon"
                    : "text-muted-foreground hover:bg-secondary/50"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-border space-y-2">
            <button
              onClick={toggleDark}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-secondary/50"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>

            <button
              onClick={() => navigate("/login")}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-destructive hover:bg-destructive/10"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </motion.aside>

        {/* MAIN */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <motion.header
            className="h-16 border-b border-border bg-card/80 backdrop-blur-xl flex items-center px-6"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-3 h-3" />
              <span className="text-foreground capitalize">
                {view === "home" ? "Dashboard" : view}
              </span>
            </div>
          </motion.header>

          <main className="flex-1 overflow-y-auto p-6">
            <AnimatePresence mode="wait">
              {view === "home" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <h1 className="font-display text-2xl font-bold text-foreground">
                      Welcome back!
                    </h1>
                    <p className="text-muted-foreground text-sm">
                      Explore internship opportunities
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {internships.map((intern) => (
                      <InternshipCard
                        key={intern._id}
                        title={intern.title}
                        company={intern.companyName}
                        location={intern.location}
                        duration={intern.duration}
                        stipend={intern.stipend}
                        onApply={() => handleApply(intern.title)}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {view === "post" && role === "company" && (
                <PostInternship onPosted={fetchInternships} />
              )}

              {view === "scam" && <ScamDetector />}
              {view === "readiness" && <ReadinessAnalyzer />}
              {view === "interview" && <InterviewGenerator />}
              {view === "mock" && <MockTest />}
              {view === "resume" && <ResumeBuilder />}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
