"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

type Job = {
  title: string;
  link: string;
  category: string;
};

// ✅ Slug → Exact Sheety category mapping
const categoryMap: Record<string, string> = {
  "customer-service": "Customer Service",
  sales: "Sales",
  "virtual-assistant": "Virtual Assistant",
  hr: "HR",
  operations: "Operations",
  it: "I.T.", // 👈 must match sheet exactly
};

export default function CategoryJobsPage() {
  const { category } = useParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categoryName = categoryMap[String(category)];

  useEffect(() => {
    if (!categoryName) return;

    async function fetchJobs() {
      try {
        const res = await fetch(
          "https://script.google.com/macros/s/AKfycbwWazFDHhCExguQBjJuBk9c4kDYp3nkZ-8GMKevpixlbmRa5_WXKhIC6YZB3CepWPLXhQ/exec"
        );
        const data = await res.json();

        // ✅ log full response
        console.log("Full Sheety response:", data);

        const key = Object.keys(data)[0];
        const allJobs: Job[] = data[key];

        // ✅ log all jobs
        console.log("All jobs:", allJobs);

        // ✅ log what we’re filtering by
        console.log("Filtering by category:", categoryName);

        const filtered = allJobs.filter(
          (job) => job.category?.trim() === categoryName
        );

        // ✅ log filtered result
        console.log("Filtered jobs:", filtered);

        setJobs(filtered);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setError("Failed to load jobs.");
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, [categoryName]);

  if (!categoryName) {
    return <p className="text-red-500">Invalid category</p>;
  }

  if (loading) return <p>Loading jobs...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto space-y-8 p-6">
      <nav className="text-sm text-gray-600 mb-4">
        <Link href="/" className="hover:underline text-emerald-700">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/remote-jobs" className="hover:underline text-emerald-700">
          Remote Jobs
        </Link>{" "}
        / <span className="font-semibold">{categoryName}</span>
      </nav>

      <h1 className="text-3xl font-bold text-emerald-700">
        {categoryName} Jobs
      </h1>

      {jobs.length === 0 ? (
        <p className="text-gray-500">
          No jobs available in this category yet.
        </p>
      ) : (
        <ul className="space-y-4">
          {jobs.map((job, idx) => (
            <li
              key={idx}
              className="flex justify-between items-center p-4 border rounded-xl shadow-sm hover:shadow-md transition bg-white"
            >
              <div>
                <h3 className="font-semibold text-lg text-emerald-700">
                  {job.title}
                </h3>
                <p className="text-sm text-gray-500">{job.category}</p>
              </div>
              <a
                href={job.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 font-medium hover:underline"
              >
                Apply Now →
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
