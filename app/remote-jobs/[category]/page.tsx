"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Job = {
  title: string;
  link: string;
  category: string;
};

// ✅ Slug → Sheety category mapping
const categoryMap: Record<string, string> = {
  "customer-service": "Customer Service",
  "sales": "Sales",
  "virtual-assistant": "Virtual Assistant",
  "hr": "HR",
  "operations": "Operations",
  "it": "I.T.", // 👈 must match sheet exactly
};

export default function CategoryJobsPage() {
  const { category } = useParams(); // e.g. "customer-service"
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categoryName = categoryMap[String(category)];

  useEffect(() => {
    if (!categoryName) return;

    async function fetchJobs() {
      try {
        const res = await fetch(
          "https://api.sheety.co/6ed518bf953502dad67bbabac4d211b6/remoteJobs/sheet1"
        );
        const data = await res.json();

        // ✅ Sheety puts rows under "sheet1"
        const allJobs: Job[] = data.sheet1;

        // ✅ Filter using the sheet’s exact category values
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

  if (!categoryName) {
    return <p className="text-red-500">Invalid category</p>;
  }

  if (loading) return <p>Loading jobs...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-6 p-4">
      <h1 className="text-2xl font-bold text-emerald-700">
        {categoryName} Jobs
      </h1>

      {jobs.length === 0 ? (
        <p className="text-gray-500">No jobs available in this category yet.</p>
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
