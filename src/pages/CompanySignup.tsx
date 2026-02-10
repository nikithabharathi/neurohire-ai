import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { companyRegister } from "@/api";

const PUBLIC_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
];

const CompanySignup = () => {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const domain = email.split("@")[1];
    if (!domain || PUBLIC_DOMAINS.includes(domain)) {
      setError("Use company domain email");
      return;
    }

    const res = await companyRegister({
      companyName,
      email,
      password,
    });

    if (res.message === "Company registered successfully") {
      navigate("/");
    } else {
      setError(res.message);
    }
  };

  return (
    <form onSubmit={handleSignup} className="p-10 max-w-md mx-auto">
      <h2 className="text-xl mb-4">Company Signup</h2>

      <input
        placeholder="Company Name"
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
        className="w-full mb-3 p-2 border"
      />

      <input
        type="email"
        placeholder="name@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full mb-3 p-2 border"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full mb-3 p-2 border"
      />

      {error && <p className="text-red-500">{error}</p>}

      <button className="w-full bg-blue-500 text-white p-2">
        Register Company
      </button>
    </form>
  );
};

export default CompanySignup;
