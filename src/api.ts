const BASE_URL = "http://localhost:5000";

// =====================
// STUDENT APIs
// =====================
export const studentRegister = async (data: {
  email: string;
  password: string;
}) => {
  const res = await fetch(`${BASE_URL}/student/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const studentLogin = async (data: {
  email: string;
  password: string;
}) => {
  const res = await fetch(`${BASE_URL}/student/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// =====================
// COMPANY APIs
// =====================
export const companyRegister = async (data: {
  companyName: string;
  email: string;
  password: string;
}) => {
  const res = await fetch(`${BASE_URL}/company/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const companyLogin = async (data: {
  email: string;
  password: string;
}) => {
  const res = await fetch(`${BASE_URL}/company/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// =====================
// INTERNSHIP APIs
// =====================
export const postInternship = async (data: {
  title: string;
  skills: string;
  duration: string;
  location: string;
  stipend: string;
  perks?: string; // ✅ OPTIONAL
}) => {
  const res = await fetch(`${BASE_URL}/company/internship`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getInternships = async () => {
  const res = await fetch(`${BASE_URL}/internships`);
  return res.json();
};
