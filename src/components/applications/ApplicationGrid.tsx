import { ApplicationCard } from './ApplicationCard';
import { Application } from '@/types';

interface ApplicationGridProps {
  applications: Application[];
}

export function ApplicationGrid({ applications }: ApplicationGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {applications.map((app) => (
        <ApplicationCard key={app.id} application={app} />
      ))}
    </div>
  );
}
