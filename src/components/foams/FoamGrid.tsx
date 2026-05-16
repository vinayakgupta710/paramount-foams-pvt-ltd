import { FoamCard } from './FoamCard';
import { Foam } from '@/types';

interface FoamGridProps {
  foams: Foam[];
}

export function FoamGrid({ foams }: FoamGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {foams.map((foam) => (
        <FoamCard key={foam.id} foam={foam} />
      ))}
    </div>
  );
}
