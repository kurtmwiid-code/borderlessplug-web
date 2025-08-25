"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Job = {
  title: string;
  link: string;
  category: string;
};

export default function CategoryJobsPage() {
  const { category } = useParams(); // 👈 App Router way
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchJobs() {
      try {
        const res = await fetch(
          "https://api.sheety.co/6ed518bf953502dad67bbabac4d211b6/remoteJobs/sheet1"
        );
        const data = await res.json();

        const allJobs: Job[] = data.sheet1;

        // Normalize slug for matching
        const filtered = allJobs.filter(
          (job) =>
            job.category?.toLowerCase().replace(/\s+/g, "-") ===
            String(category).toLowerCase()
        );

        setJobs(filtered);
      } catch (err) {
        console.error("Error fetching jobs:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, [category]);

  if (loading) return <p>Loading jobs...</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-emerald-700">
        {String(category).replace("-", " ")} Jobs
      </h1>

      {jobs.length === 0 ? (
        <p className="text-gray-500">No jobs found in this category.</p>
      ) : (
        <ul className="space-y-4">
          {jobs.map((job, idx) => (
            <li key={idx} className="p-4 bg-white shadow rounded-lg border">
              <a
                href={job.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-emerald-700 hover:underline"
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
