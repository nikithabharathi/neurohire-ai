const Index = () => {
  // Redirect to splash
  if (typeof window !== "undefined") {
    window.location.href = "/";
  }
  return null;
};

export default Index;
