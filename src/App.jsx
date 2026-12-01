import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesAndStaffing from "./components/ServicesAndStaffing";
import IndustriesAndJobs from "./components/IndustriesAndJobs";
import AboutAndContact from "./components/AboutAndContact";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJobTitle, setSelectedJobTitle] = useState("");

  const handleApplyJob = (job) => {
    setSelectedJobTitle(job.title);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#040b1c] text-white selection:bg-orange-500 selection:text-white">
      <div className="relative bg-gradient-to-b from-[#040b1c] via-[#07193d] to-[#040b1c] pb-20">
        <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <Hero />
      </div>

      <main>
        <ServicesAndStaffing />
        <IndustriesAndJobs
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery("")}
          onApplyJob={handleApplyJob}
        />
        <AboutAndContact selectedJobTitle={selectedJobTitle} />
      </main>
    </div>
  );
}