import { notFound } from 'next/navigation';
import { HomeExperience } from '@/sections/home/HomeExperience';

export default async function MotionReview({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  if (process.env.NODE_ENV !== 'development') notFound();
  const query = await searchParams;
  return (
    <HomeExperience
      concept={query.concept === 'recede' ? 'recede' : 'threshold'}
      review={{
        lighting: query.light === 'silk' ? 'silk' : 'studio',
        idle: query.idle === 'drift' ? 'drift' : 'suspended',
      }}
    />
  );
}
