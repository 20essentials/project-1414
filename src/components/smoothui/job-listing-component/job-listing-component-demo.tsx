"use client";

import JobListingComponent, {
  type Job,
} from "@/components/smoothui/job-listing-component";
import { jobListingJobs } from "@/components/smoothui/job-listing-component/default-data";

export interface JobListingComponentDemoProps {
  jobs?: Job[];
}

export function JobListingComponentDemo({
  jobs = jobListingJobs,
}: JobListingComponentDemoProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center p-6">
      <JobListingComponent jobs={jobs} />
    </div>
  );
}
