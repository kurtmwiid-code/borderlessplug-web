"use client";

import { useRouter } from "next/router";
import { useEffect, useState } from "react";

// ✅ Slug → Sheet Category mapping
const categoryMap: Record<string, string> = {
  "customer-service": "Customer Service",
  "sales": "Sales",
  "virtual-assistant": "Virtual Assistant",
  "hr": "HR",
  "operations": "Operations",
  "it": "I.T", // 👈 must match sheet exactly
};

type Job = {
  title: string;
  link: string;
  category: string;
};

export default function CategoryJobsPage() {
  const router = useRouter();
  const { slug } = router.query;

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Get category name from slug
  const categoryName = slug ? categoryMap[slug as string] : null;

  useEffect(() => {
    if (!categoryName) return;

    async function fetchJobs() {
      try {
        // Replace with your sheet fetch endpoint
        const res = await fetch("/api/jobs"); 
        const data: Job[] = await res.json();

        // ✅ Filter by sheet category
        const filtered = data.filter((job) => job.category === categoryName);
        setJobs(filtered);
      } catch (err) {
        console.error("Error fetching jobs:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, [categoryName]);

  if (!slug || !categoryName) {
    return <p>Invalid category</p>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-emerald-700">
        {categoryName} Jobs
      </h1>

      {loading ? (
        <p>Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <p>No jobs available in this category yet.</p>
      ) : (
        <ul className="space-y-4">
          {jobs.map((job, idx) => (
            <li
              key={idx}
              className="p-4 border rounded-lg shadow hover:shadow-md transition"
            >
              <a
                href={job.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 font-semibold hover:underline"
              >
                {job.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}