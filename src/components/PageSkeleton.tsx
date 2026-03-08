import { Skeleton } from "@/components/ui/skeleton";

export const SectionSkeleton = () => (
  <div className="py-12 container mx-auto px-4 sm:px-6 space-y-6">
    <div className="flex flex-col items-center gap-3 mb-8">
      <Skeleton className="h-6 w-28 rounded-full" />
      <Skeleton className="h-9 w-64" />
      <Skeleton className="h-5 w-96 max-w-full" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="h-40 rounded-xl" />
      ))}
    </div>
  </div>
);

export const BannerSkeleton = () => (
  <div className="container mx-auto px-4 sm:px-6 py-4">
    <Skeleton className="h-24 w-full rounded-xl" />
  </div>
);

export const ButtonsSkeleton = () => (
  <div className="container mx-auto px-4 sm:px-6 mb-8">
    <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-stretch sm:items-center gap-3">
      <Skeleton className="h-12 flex-1 rounded-lg" />
      <Skeleton className="h-12 flex-1 rounded-lg" />
    </div>
  </div>
);

export const ContactSkeleton = () => (
  <div className="py-12 container mx-auto px-4 sm:px-6">
    <div className="flex flex-col items-center gap-3 mb-8">
      <Skeleton className="h-6 w-24 rounded-full" />
      <Skeleton className="h-9 w-48" />
    </div>
    <div className="flex justify-center gap-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <Skeleton key={i} className="h-20 w-20 rounded-xl" />
      ))}
    </div>
  </div>
);
