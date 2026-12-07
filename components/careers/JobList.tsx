"use client";

import { useEffect, useState } from "react";
import { todayIso } from "@/data/jobs";

export type JobView = {
  id: string;
  title: string;
  meta: string[];
  deadline: string;
  deadlineLabel: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  apply: string;
  linkedin?: string;
};

/**
 * The open positions, each a fold: the role, where and when to apply by; opened, the role in full and how to apply.
 * The page is built ahead of time, so an opening whose deadline passes before the next publish is hidden here, in the
 * visitor's browser, by the same India date the build used.
 */
export function JobList({ jobs, empty }: { jobs: JobView[]; empty: React.ReactNode }) {
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(todayIso()), []);
  const open = today ? jobs.filter((j) => j.deadline >= today) : jobs;
  if (!open.length) return <>{empty}</>;
  return (
    <ul className="job-list" data-no-overlap>
      {open.map((j) => (
        <li key={j.id} id={`job-${j.id}`}>
          <details className="job group">
            <summary>
              <span className="job-head">
                <span className="font-heading text-h4 text-fg-primary">{j.title}</span>
                <span className="job-meta">{j.meta.join(" · ")}</span>
              </span>
              <span className="job-by">
                Apply by <time dateTime={j.deadline}>{j.deadlineLabel}</time>
              </span>
              <span className="job-toggle" aria-hidden="true" />
            </summary>
            <div className="job-body">
              <p className="text-body-lg text-fg-secondary">{j.summary}</p>
              {(j.responsibilities.length > 0 || j.requirements.length > 0) && (
                <div className="job-lists">
                  {j.responsibilities.length > 0 && (
                    <div className="grid content-start gap-3">
                      <h3 className="eyebrow text-fg-muted">What you will do</h3>
                      <ul className="job-points">
                        {j.responsibilities.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {j.requirements.length > 0 && (
                    <div className="grid content-start gap-3">
                      <h3 className="eyebrow text-fg-muted">What we look for</h3>
                      <ul className="job-points">
                        {j.requirements.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
              <div className="job-actions">
                <a className="btn btn-primary" href={j.apply}>
                  Apply by email
                </a>
                {j.linkedin && (
                  <a className="btn btn-secondary" href={j.linkedin} target="_blank" rel="noopener noreferrer">
                    Apply on LinkedIn
                  </a>
                )}
              </div>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
