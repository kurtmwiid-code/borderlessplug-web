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
  "it": "I.T", // 👈 must match exactly how it appears in Sheety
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
  const [error, setError] = useState<string | null>(null);

  const categoryName = slug ? categoryMap[String(slug)] : null;

  useEffect(() => {
    if (!categoryName) return;

    async function fetchJobs() {
      try {
        setLoading(true);
        setError(null);

        // ✅ Fetch directly from Sheety API
        const res = await fetch(
          "https://api.sheety.co/6ed518bf953502dad67bbabac4d211b6/remoteJobs/sheet1"
        );

        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

        const data = await res.json();

        // ✅ Sheety wraps rows in `sheet1`
        const allJobs: Job[] = data.sheet1.map((row: any) => ({
          title: row.title,
          link: row.link,
          category: row.category,
        }));

        // ✅ Filter jobs by category name
        const filtered = allJobs.filter(
          (job) => job.category === categoryName
        );

        setJobs(filtered);
      } catch (err: any) {
        console.error("Error fetching jobs:", err);
        setError("Failed to load jobs.");
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, [categoryName]);

  if (!slug || !categoryName) {
    return <p className="text-red-500">Invalid category</p>;
  }

  return (
    <div className="space-y-6 p-4">
      <h1 className="text-3xl font-bold text-emerald-700">
        {categoryName} Jobs
      </h1>

      {loading && <p>Loading jobs...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <>
          {jobs.length === 0 ? (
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
        </>
      )}
    </div>
  );
}
