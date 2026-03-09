export default function Skeleton({
  rows = 5,
  height = "h-4",
  width = "w-full",
  variant = "text",
  className = "",
}) {
  const baseStyle = `
    relative overflow-hidden
    animate-pulse
    bg-gray-200 dark:bg-gray-800
    rounded-lg
  `;

  if (variant === "avatar") {
    return (
      <div
        className={`
          ${baseStyle}
          w-14 h-14 rounded-full
          ${className}
        `}
      />
    );
  }

  if (variant === "card") {
    return (
      <div className="space-y-4 p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
        <div className={`${baseStyle} h-5 w-1/2`} />
        <div className={`${baseStyle} h-4 w-full`} />
        <div className={`${baseStyle} h-4 w-5/6`} />
        <div className={`${baseStyle} h-4 w-3/4`} />
      </div>
    );
  }

  if (variant === "table") {
    return (
      <div className="space-y-4 p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
        {Array(rows)
          .fill(0)
          .map((_, i) => (
            <div key={i} className="grid grid-cols-4 gap-6">
              <div className={`${baseStyle} h-4`} />
              <div className={`${baseStyle} h-4`} />
              <div className={`${baseStyle} h-4`} />
              <div className={`${baseStyle} h-4`} />
            </div>
          ))}
      </div>
    );
  }

  return (
    <div className={`space-y-3 w-full ${className}`}>
      {Array(rows)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className={`${baseStyle} ${height} ${width}`}
          />
        ))}
    </div>
  );
}