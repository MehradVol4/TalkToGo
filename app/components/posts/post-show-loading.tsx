import { Skeleton } from "@heroui/react";

export default function PostShowLoading() {
  return (
    <div className="m-4">
      <div className="my-2">
        <Skeleton className="h-8 w-md" />
      </div>
      <div className="p-4 border rounded space-x-0.5 space-y-2">
        <Skeleton className="h-6 w-sm" />
      </div>
    </div>
  );
}
