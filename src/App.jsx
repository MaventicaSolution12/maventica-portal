import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import NeuralMeshCanvas from "./components/NeuralMeshCanvas";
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
      {/* Full-Screen (100vh) Hero + Navbar Wrapper with Edge-to-Edge Neural Mesh */}
      <div className="relative min-h-screen w-full overflow-hidden flex flex-col bg-[#040b1c]">
        <NeuralMeshCanvas />

        <div className="relative z-20">
          <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        </div>

        <div className="relative z-10 flex-1 flex flex-col">
          <Hero />
        </div>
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