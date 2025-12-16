interface EmptyStateProps {
  message?: string;
  description?: string;
}

export function EmptyState({
  message = 'Không có dữ liệu',
  description,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] p-8 text-center">
      <div className="text-gray-500 text-lg font-semibold mb-2">{message}</div>
      {description && <div className="text-gray-400 text-sm">{description}</div>}
    </div>
  );
}

