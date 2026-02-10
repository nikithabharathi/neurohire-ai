import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { studentRegister } from "@/api";

const StudentSignup = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.endsWith("@gmail.com")) {
      setError("Only @gmail.com allowed");
      return;
    }

    if (password.length < 4) {
      setError("Password too short");
      return;
    }

    const res = await studentRegister({ email, password });

    if (res.message === "Student registered successfully") {
      navigate("/");
    } else {
      setError(res.message);
    }
  };

  return (
    <form onSubmit={handleSignup} className="p-10 max-w-md mx-auto">
      <h2 className="text-xl mb-4">Student Signup</h2>

      <input
        type="email"
        placeholder="name@gmail.com"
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
        Sign Up
      </button>
    </form>
  );
};

export default StudentSignup;
