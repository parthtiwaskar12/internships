import React from "react";

export type SkeletonVariant =
  | "card"
  | "list-item"
  | "table-row"
  | "text"
  | "circle"
  | "custom";

interface LoadingSkeletonProps {
  variant?: SkeletonVariant;
  count?: number;
  className?: string;
  width?: string;
  height?: string;
}

function SkeletonBase({
  className = "",
  width,
  height,
}: {
  className?: string;
  width?: string;
  height?: string;
}) {
  const style: React.CSSProperties = {};
  if (width) style.width = width;
  if (height) style.height = height;

  return (
    <div
      className={`bg-[var(--gray-200)] rounded animate-pulse ${className}`}
      style={style}
    />
  );
}

function CardSkeleton() {
  return (
    <div className="bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 rounded-[var(--radius-md)] p-6 space-y-4 shadow-[var(--shadow-card)]">
      <SkeletonBase className="h-6 w-3/4" />
      <SkeletonBase className="h-4 w-full" />
      <SkeletonBase className="h-4 w-5/6" />
      <div className="flex gap-2 pt-2">
        <SkeletonBase className="h-8 w-20" />
        <SkeletonBase className="h-8 w-20" />
      </div>
    </div>
  );
}

function ListItemSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 rounded-[var(--radius-md)]">
      <SkeletonBase className="w-10 h-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <SkeletonBase className="h-4 w-1/2" />
        <SkeletonBase className="h-3 w-3/4" />
      </div>
      <SkeletonBase className="h-8 w-16" />
    </div>
  );
}

function TableRowSkeleton() {
  return (
    <div className="flex items-center gap-4 p-3 border-b border-[var(--gray-200)]">
      <SkeletonBase className="h-4 w-1/4" />
      <SkeletonBase className="h-4 w-1/4" />
      <SkeletonBase className="h-4 w-1/4" />
      <SkeletonBase className="h-4 w-1/4" />
    </div>
  );
}

export function LoadingSkeleton({
  variant = "custom",
  count = 1,
  className = "",
  width,
  height = "16px",
}: LoadingSkeletonProps) {
  const renderSkeleton = () => {
    switch (variant) {
      case "card":
        return <CardSkeleton />;
      case "list-item":
        return <ListItemSkeleton />;
      case "table-row":
        return <TableRowSkeleton />;
      case "text":
        return (
          <SkeletonBase className={className} width={width} height={height} />
        );
      case "circle":
        return (
          <SkeletonBase
            className={`rounded-full ${className}`}
            width={width || height}
            height={height}
          />
        );
      case "custom":
        return (
          <SkeletonBase className={className} width={width} height={height} />
        );
    }
  };

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={count > 1 ? "mb-4" : ""}>
          {renderSkeleton()}
        </div>
      ))}
    </>
  );
}
