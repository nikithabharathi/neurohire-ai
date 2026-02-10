import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, Variants } from "framer-motion";
import { GraduationCap, Building2, Mail, Lock, ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";
import ParticleBackground from "@/components/ParticleBackground";
import { studentLogin, companyLogin } from "@/api";

const PUBLIC_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "aol.com",
  "icloud.com",
];

const cardVariants: Variants = {
  hidden: { y: 40, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const Login = () => {
  const navigate = useNavigate();

  // Student state
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPass, setStudentPass] = useState("");
  const [studentError, setStudentError] = useState("");

  // Company state
  const [companyEmail, setCompanyEmail] = useState("");
  const [companyPass, setCompanyPass] = useState("");
  const [companyError, setCompanyError] = useState("");

  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStudentError("");

    if (!studentEmail.endsWith("@gmail.com")) {
      setStudentError("Only @gmail.com emails allowed");
      return;
    }

    const res = await studentLogin({
      email: studentEmail,
      password: studentPass,
    });

    if (res.message === "Student login successful") {
      navigate("/dashboard/student");
    } else {
      setStudentError(res.message);
    }
  };

  const handleCompanyLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setCompanyError("");

    const domain = companyEmail.split("@")[1];
    if (!domain || PUBLIC_DOMAINS.includes(domain)) {
      setCompanyError("Use company domain email");
      return;
    }

    const res = await companyLogin({
      email: companyEmail,
      password: companyPass,
    });

    if (res.message === "Company login successful") {
      navigate("/dashboard/company");
    } else {
      setCompanyError(res.message);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticleBackground />

      <div className="relative z-10 flex flex-col items-center pt-12 pb-20 px-4">
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <Logo size="md" />
          <h1 className="text-2xl font-bold">NEURO HIRE</h1>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl">
          {/* STUDENT */}
          <motion.div
            className="flex-1 p-8 rounded-xl"
            custom={0}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
            <h2 className="mb-4">Student Login</h2>

            <form onSubmit={handleStudentLogin} className="space-y-4">
              <input
                type="email"
                placeholder="name@gmail.com"
                value={studentEmail}
                onChange={(e) => setStudentEmail(e.target.value)}
                className="w-full p-2 border"
              />

              <input
                type="password"
                placeholder="Password"
                value={studentPass}
                onChange={(e) => setStudentPass(e.target.value)}
                className="w-full p-2 border"
              />

              {studentError && (
                <p className="text-red-500">{studentError}</p>
              )}

              <button className="w-full p-2 bg-blue-500 text-white">
                Login as Student
              </button>

              <p
                className="text-center text-sm text-blue-500 cursor-pointer"
                onClick={() => navigate("/signup/student")}
              >
                New student? Sign up
              </p>
            </form>
          </motion.div>

          {/* COMPANY */}
          <motion.div
            className="flex-1 p-8 rounded-xl"
            custom={1}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
            <h2 className="mb-4">Company Login</h2>

            <form onSubmit={handleCompanyLogin} className="space-y-4">
              <input
                type="email"
                placeholder="name@company.com"
                value={companyEmail}
                onChange={(e) => setCompanyEmail(e.target.value)}
                className="w-full p-2 border"
              />

              <input
                type="password"
                placeholder="Password"
                value={companyPass}
                onChange={(e) => setCompanyPass(e.target.value)}
                className="w-full p-2 border"
              />

              {companyError && (
                <p className="text-red-500">{companyError}</p>
              )}

              <button className="w-full p-2 bg-blue-500 text-white">
                Login as Company
              </button>

              <p
                className="text-center text-sm text-blue-500 cursor-pointer"
                onClick={() => navigate("/signup/company")}
              >
                New company? Register
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;
