import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  MapPin,
  SearchX,
  Send,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

// Apna deployed Google Apps Script Web App URL yahan rakhein
export const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxS8Cra7PmJ5MHBt60SnvreiL9jEHVK9-Wax2GTwrdN5DX6s6MXJ-cesGjauQ5QU6PyzA/exec";

const INDUSTRIES = [
  "Technology & Software",
  "Finance & Banking",
  "Healthcare",
  "E-Commerce",
  "Manufacturing",
  "Telecommunications",
  "Retail & FMCG",
  "Education & Training",
];

function isConfiguredUrl(url) {
  return Boolean(
    url &&
      url.trim() !== "" &&
      !url.includes("YOUR_DEPLOYED_ID") &&
      !url.includes("PASTE_YOUR")
  );
}

export default function IndustriesAndJobs({
  searchQuery = "",
  onClearSearch,
}) {
  const [jobs, setJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [selectedIndustry, setSelectedIndustry] = useState("All");
  const [jobTrack, setJobTrack] = useState("ALL");
  const [expandedJobs, setExpandedJobs] = useState({});

  // Quick Apply Modal State
  const [applyingJob, setApplyingJob] = useState(null);
  const [applicant, setApplicant] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    resumeLink: "",
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);

  const toggleExpandJob = (jobKey) => {
    setExpandedJobs((prev) => ({
      ...prev,
      [jobKey]: !prev[jobKey],
    }));
  };

  const fetchLiveJobs = useCallback(async (silent = false) => {
    if (!isConfiguredUrl(APPS_SCRIPT_URL)) {
      setLoadingJobs(false);
      return;
    }

    if (!silent) setLoadingJobs(true);
    try {
      const res = await fetch(`${APPS_SCRIPT_URL}?t=${Date.now()}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (data?.status === "ok" && Array.isArray(data.jobs)) {
        setJobs(data.jobs);
      }
    } catch {
      // Network error par existing state preserve rakhein
    } finally {
      if (!silent) setLoadingJobs(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveJobs(false);

    const interval = setInterval(() => {
      fetchLiveJobs(true);
    }, 10000);

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        fetchLiveJobs(true);
      }
    };

    window.addEventListener("focus", handleVisibilityOrFocus);
    document.addEventListener("visibilitychange", handleVisibilityOrFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", handleVisibilityOrFocus);
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
    };
  }, [fetchLiveJobs]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesTrack = jobTrack === "ALL" || job.type === jobTrack;
      const matchesQuery =
        !q ||
        String(job.title || "").toLowerCase().includes(q) ||
        String(job.company || "").toLowerCase().includes(q) ||
        String(job.location || "").toLowerCase().includes(q) ||
        String(job.type || "").toLowerCase().includes(q) ||
        String(job.description || "").toLowerCase().includes(q);
      return matchesTrack && matchesQuery;
    });
  }, [jobs, searchQuery, jobTrack]);

  const openApplyModal = (job) => {
    setApplyingJob(job);
    setFormError("");
    setApplySuccess(false);
  };

  const closeApplyModal = () => {
    setApplyingJob(null);
    setResumeFile(null);
    setFormError("");
    setApplySuccess(false);
  };

  // US Phone Formatter: (555) 234-5678
  const handlePhoneChange = (raw) => {
    const digits = raw
      .replace(/\D/g, "")
      .replace(/^1(?=\d{10})/, "")
      .slice(0, 10);
    let formatted = digits;
    if (digits.length > 6) {
      formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    } else if (digits.length > 3) {
      formatted = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    } else if (digits.length > 0) {
      formatted = `(${digits}`;
    }
    setApplicant((prev) => ({ ...prev, phone: formatted }));
  };

  const handleFileSelect = (file) => {
    setFormError("");
    if (!file) {
      setResumeFile(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFormError("Resume file size must be under 5 MB.");
      return;
    }
    setResumeFile(file);
  };

  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || "");
        resolve(result.split(",")[1] || "");
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    if (!applyingJob || submitting) return;
    setFormError("");

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneDigits = applicant.phone.replace(/\D/g, "");

    if (!emailRegex.test(applicant.email.trim())) {
      setFormError("Please enter a valid email address (e.g. name@domain.com).");
      return;
    }
    if (phoneDigits.length !== 10) {
      setFormError("Please enter a valid 10-digit US phone number.");
      return;
    }
    if (!resumeFile && !applicant.resumeLink.trim()) {
      setFormError("Please upload your resume or provide a resume link.");
      return;
    }

    setSubmitting(true);

    const payload = {
      formType: "application",
      jobTitle: applyingJob.title,
      name: applicant.name.trim(),
      email: applicant.email.trim().toLowerCase(),
      phone: `+1 ${applicant.phone}`,
      experience: applicant.experience.trim(),
      resumeLink: applicant.resumeLink.trim(),
    };
    const fileToUpload = resumeFile;

    // Instant UI confirmation
    setApplySuccess(true);
    setSubmitting(false);
    setApplicant({
      name: "",
      email: "",
      phone: "",
      experience: "",
      resumeLink: "",
    });
    setResumeFile(null);

    if (isConfiguredUrl(APPS_SCRIPT_URL)) {
      try {
        let fileBase64 = "";
        let fileName = "";
        let mimeType = "";

        if (fileToUpload) {
          fileBase64 = await fileToBase64(fileToUpload);
          const safeName = payload.name.replace(/[^a-zA-Z0-9_-]+/g, "_");
          fileName = `${safeName || "Candidate"}_${fileToUpload.name}`;
          mimeType = fileToUpload.type || "application/pdf";
        }

        fetch(APPS_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...payload,
            fileBase64,
            fileName,
            mimeType,
          }),
        });
      } catch {
        // Silent background fallback
      }
    }
  };

  return (
    <>
      {/* Industries Section */}
      <section
        id="industries"
        className="relative bg-[#050d22] text-white py-20 sm:py-24 px-4 sm:px-8 lg:px-14 border-t border-white/10"
      >
        <div className="max-w-[1320px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-orange-500">
                <span className="w-6 h-[1.5px] bg-orange-500" />
                <span>Industries We Serve</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
                Domain depth across{" "}
                <span className="text-orange-500">high-growth sectors</span>
              </h2>
            </div>
            <p className="text-sm text-slate-300/85 max-w-md">
              Specialized recruitment pipelines built for enterprise technology, finance, healthcare, and operational teams.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIES.map((industry) => {
              const active = selectedIndustry === industry;
              return (
                <button
                  key={industry}
                  type="button"
                  onClick={() => setSelectedIndustry(active ? "All" : industry)}
                  className={`group text-left rounded-xl p-5 border transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? "bg-gradient-to-r from-orange-500/20 to-[#07193d] border-orange-500 shadow-[0_10px_30px_rgba(249,115,22,0.15)]"
                      : "bg-[#07193d]/50 hover:bg-[#07193d] border-white/10 hover:border-orange-500/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? "bg-orange-500 text-white"
                          : "bg-white/5 text-orange-400 group-hover:bg-orange-500/15"
                      }`}
                    >
                      <Building2 className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold text-white">
                      {industry}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      active
                        ? "text-orange-400 translate-x-0.5 -translate-y-0.5"
                        : "text-slate-400 group-hover:text-orange-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Job Board Section */}
      <section
        id="jobs"
        className="relative bg-[#040b1c] text-white py-24 sm:py-28 px-4 sm:px-8 lg:px-14 border-t border-white/10"
      >
        <div className="max-w-[1320px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-orange-500">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Careers &amp; Open Roles</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em]">
                Featured Job Openings
              </h2>
              {selectedIndustry !== "All" && (
                <p className="text-xs text-orange-400 font-medium">
                  Highlighted sector: {selectedIndustry}
                </p>
              )}
            </div>

            {/* Track Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {["ALL", "IT", "Non-IT"].map((track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => setJobTrack(track)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
                    jobTrack === track
                      ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25"
                      : "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {track === "ALL" ? "All Roles" : `${track} Roles`}
                </button>
              ))}
            </div>
          </div>

          {searchQuery.trim() !== "" && (
            <div className="rounded-xl bg-[#07193d]/80 border border-orange-500/30 px-5 py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm">
              <p className="text-slate-200">
                Showing results for{" "}
                <span className="font-semibold text-orange-400">
                  "{searchQuery.trim()}"
                </span>{" "}
                ({filteredJobs.length} found)
              </p>
              {onClearSearch && (
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="text-xs font-semibold text-orange-400 hover:text-orange-300 underline cursor-pointer"
                >
                  Clear search
                </button>
              )}
            </div>
          )}

          {loadingJobs && jobs.length === 0 ? (
            <div className="rounded-2xl bg-[#07193d]/40 border border-white/10 p-12 text-center text-sm text-slate-300">
              Loading live openings from Maventica hiring board...
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="rounded-2xl bg-[#07193d]/50 border border-white/10 p-12 text-center space-y-3">
              <SearchX className="w-10 h-10 text-orange-400 mx-auto" />
              <h3 className="text-lg font-semibold text-white">
                No open roles available right now
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                All current positions are closed or no roles match your active filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              <AnimatePresence mode="popLayout">
                {filteredJobs.map((job, idx) => {
                  const jobKey = job.id ?? `${job.title}-${idx}`;
                  const descText = String(job.description || "").trim();
                  const isLongDesc =
                    descText.length > 50 || descText.includes("\n");
                  const isExpanded = Boolean(expandedJobs[jobKey]);
                  const previewText =
                    !isExpanded && isLongDesc
                      ? `${descText.slice(0, 50).trim()}...`
                      : descText;

                  return (
                    <motion.article
                      key={jobKey}
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className="group rounded-2xl bg-[#07193d]/60 hover:bg-[#081f4d] border border-white/10 hover:border-orange-500/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors leading-snug">
                            {job.title}
                          </h3>
                          <span className="shrink-0 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-orange-500/15 text-orange-400 border border-orange-500/30">
                            {job.type}
                          </span>
                        </div>

                        {/* Clean Location & Optional Company (No Briefcase Icon) */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
                          {job.company && (
                            <span className="font-medium text-slate-200">
                              {job.company}
                            </span>
                          )}
                          {job.company && job.location && (
                            <span className="text-slate-600">•</span>
                          )}
                          {job.location && (
                            <span className="inline-flex items-center gap-1 text-slate-400">
                              <MapPin className="w-3.5 h-3.5 text-orange-400" />
                              {job.location}
                            </span>
                          )}
                        </div>

                        {/* Job Description with See More / See Less */}
                        <div className="space-y-1.5">
                          <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed whitespace-pre-line">
                            {previewText}
                          </p>

                          {isLongDesc && (
                            <button
                              type="button"
                              onClick={() => toggleExpandJob(jobKey)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-orange-400 hover:text-orange-300 transition cursor-pointer pt-0.5"
                            >
                              <span>{isExpanded ? "See Less" : "See More"}</span>
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="pt-5 mt-6 border-t border-white/10 space-y-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="px-2.5 py-1 rounded bg-white/5 text-slate-200 font-medium">
                            {job.experience}
                          </span>
                          <span className="font-semibold text-orange-400">
                            {job.salary}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => openApplyModal(job)}
                          className="w-full py-2.5 px-4 rounded-lg bg-white/10 hover:bg-orange-500 text-white text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>Apply Now</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* Quick Apply + Resume Upload Modal */}
      <AnimatePresence>
        {applyingJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="w-full max-w-lg rounded-2xl bg-[#07193d] border border-white/15 p-6 sm:p-8 text-white shadow-2xl space-y-5 relative"
            >
              <button
                type="button"
                onClick={closeApplyModal}
                aria-label="Close modal"
                className="absolute top-5 right-5 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400">
                  Quick Application
                </p>
                <h3 className="text-xl font-bold mt-1">{applyingJob.title}</h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  {[applyingJob.company, applyingJob.location]
                    .filter(Boolean)
                    .join(" • ")}
                </p>

                {applyingJob.description && (
                  <div className="mt-3 rounded-xl bg-[#040b1c]/80 border border-white/10 p-3.5 max-h-32 overflow-y-auto">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-orange-400 mb-1">
                      Role Details &amp; Skills
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                      {applyingJob.description}
                    </p>
                  </div>
                )}
              </div>

              {applySuccess ? (
                <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/40 p-5 space-y-3 text-center">
                  <CheckCircle2 className="w-9 h-9 text-emerald-400 mx-auto" />
                  <h4 className="text-base font-bold text-white">
                    Application Submitted!
                  </h4>
                  <p className="text-xs text-slate-300">
                    Your profile has been recorded for Maventica&apos;s recruitment team.
                  </p>
                  <button
                    type="button"
                    onClick={closeApplyModal}
                    className="px-5 py-2 rounded-lg bg-orange-500 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplicationSubmit} className="space-y-4">
                  {formError && (
                    <div className="rounded-lg bg-red-500/15 border border-red-500/40 px-3.5 py-2.5 text-xs text-red-300">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={applicant.name}
                      onChange={(e) =>
                        setApplicant({ ...applicant, name: e.target.value })
                      }
                      className="w-full rounded-lg bg-[#040b1c] border border-white/15 focus:border-orange-500 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={applicant.email}
                      onChange={(e) =>
                        setApplicant({ ...applicant, email: e.target.value })
                      }
                      className="w-full rounded-lg bg-[#040b1c] border border-white/15 focus:border-orange-500 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="tel"
                      required
                      placeholder="US Phone (555) 234-5678 *"
                      value={applicant.phone}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      className="w-full rounded-lg bg-[#040b1c] border border-white/15 focus:border-orange-500 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Total Experience (e.g. 4 yrs) *"
                      value={applicant.experience}
                      onChange={(e) =>
                        setApplicant({
                          ...applicant,
                          experience: e.target.value,
                        })
                      }
                      className="w-full rounded-lg bg-[#040b1c] border border-white/15 focus:border-orange-500 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>

                  <label className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/25 hover:border-orange-500/70 bg-[#040b1c]/70 px-4 py-3 cursor-pointer transition">
                    <div className="flex items-center gap-3 min-w-0">
                      {resumeFile ? (
                        <FileText className="w-5 h-5 text-orange-400 shrink-0" />
                      ) : (
                        <Upload className="w-5 h-5 text-orange-400 shrink-0" />
                      )}
                      <span className="text-xs text-slate-300 truncate">
                        {resumeFile
                          ? resumeFile.name
                          : "Upload Resume (PDF / DOC, max 5MB)"}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-orange-400 shrink-0">
                      Browse
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) =>
                        handleFileSelect(e.target.files?.[0] || null)
                      }
                    />
                  </label>

                  <input
                    type="url"
                    placeholder="Or paste LinkedIn / Google Drive Resume Link"
                    value={applicant.resumeLink}
                    onChange={(e) =>
                      setApplicant({
                        ...applicant,
                        resumeLink: e.target.value,
                      })
                    }
                    className="w-full rounded-lg bg-[#040b1c] border border-white/15 focus:border-orange-500 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                  />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-lg bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>
                      {submitting ? "Submitting..." : "Submit Application"}
                    </span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}