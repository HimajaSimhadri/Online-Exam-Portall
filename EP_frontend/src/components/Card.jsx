import { useState } from "react";

export default function Card({
  children,
  title,
  subtitle,
  footer,
  icon,
  onClick,
  className = "",
  padding = "p-6",
  hover = true,
  shadow = "md",
  disabled = false,
  loading = false,
}) {
  const [isPressed, setIsPressed] = useState(false);

  const shadowMap = {
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",
  };

  const handleKeyDown = (e) => {
    if (!disabled && onClick && (e.key === "Enter" || e.key === " ")) {
      onClick();
    }
  };

  return (
    <div
      onClick={!disabled ? onClick : undefined}
      onKeyDown={handleKeyDown}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      role={onClick ? "button" : "article"}
      tabIndex={onClick && !disabled ? 0 : -1}
      className={`
        w-full
        bg-white dark:bg-gray-900
        rounded-2xl
        border border-gray-200 dark:border-gray-700
        transition-all duration-200
        ${shadowMap[shadow]}
        ${padding}
        ${
          hover && onClick && !disabled
            ? "hover:-translate-y-0.5 hover:shadow-lg"
            : ""
        }
        ${isPressed ? "scale-[0.98]" : ""}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        focus:outline-none focus:ring-2 focus:ring-blue-600
        ${className}
      `}
    >
      {(title || icon || subtitle) && (
        <div className="flex items-start gap-4 mb-5">

          {icon && (
            <div className="flex items-center justify-center 
                            w-10 h-10 
                            rounded-lg 
                            bg-blue-100 dark:bg-blue-900/40 
                            text-blue-600 dark:text-blue-400 
                            text-lg">
              {icon}
            </div>
          )}

          <div className="flex flex-col">
            {title && (
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
        {loading ? (
          <div className="space-y-2 animate-pulse">
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4" />
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
          </div>
        ) : (
          children
        )}
      </div>

      {footer && (
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          {footer}
        </div>
      )}
    </div>
  );
}