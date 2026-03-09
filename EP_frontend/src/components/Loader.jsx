export default function Loader({
  size = "md",
  color = "brand",
  text = "",
  fullScreen = false,
  variant = "spinner",
}) {
  const sizeMap = {
    sm: 28,
    md: 48,
    lg: 72,
  };

  const resolvedSize =
    typeof size === "number" ? size : sizeMap[size] || 48;

  const colorMap = {
    brand:
      "border-indigo-600 bg-gradient-to-r from-indigo-600 to-blue-600",
    blue: "border-blue-600 bg-blue-600",
    green: "border-green-600 bg-green-600",
    red: "border-red-600 bg-red-600",
    gray: "border-gray-500 bg-gray-500",
  };

  const resolvedColor = colorMap[color] || colorMap.brand;
  const borderColor = resolvedColor.split(" ")[0];
  const bgColor = resolvedColor.includes("gradient")
    ? "bg-gradient-to-r from-indigo-600 to-blue-600"
    : resolvedColor.split(" ")[1];

  return (
    <div
      aria-busy="true"
      className={`
        flex flex-col items-center justify-center gap-4
        ${fullScreen
          ? "fixed inset-0 bg-white/70 dark:bg-black/70 backdrop-blur-md z-50"
          : "py-12"}
      `}
    >

      {/* ================= SPINNER ================= */}
      {variant === "spinner" && (
        <div
          className={`
            animate-spin rounded-full
            border-4 border-gray-200 dark:border-gray-700
            border-t-4 ${borderColor}
            shadow-lg
          `}
          style={{
            height: resolvedSize,
            width: resolvedSize,
          }}
        />
      )}

      {/* ================= DOTS ================= */}
      {variant === "dots" && (
        <div className="flex gap-3">
          <span className={`w-3 h-3 rounded-full ${bgColor} animate-bounce`} />
          <span className={`w-3 h-3 rounded-full ${bgColor} animate-bounce delay-150`} />
          <span className={`w-3 h-3 rounded-full ${bgColor} animate-bounce delay-300`} />
        </div>
      )}

      {/* ================= PULSE ================= */}
      {variant === "pulse" && (
        <div
          className={`rounded-full ${bgColor} animate-pulse shadow-xl`}
          style={{
            height: resolvedSize,
            width: resolvedSize,
          }}
        />
      )}

      {/* ================= BRAND TEXT ================= */}
      {text && (
        <p className="text-sm font-semibold tracking-wide text-gray-600 dark:text-gray-300">
          {text}
        </p>
      )}

      {/* Optional AENEXZ Branding */}
      {!text && (
        <p className="text-xs tracking-widest font-bold text-indigo-600 dark:text-indigo-400">
          AENEXZ
        </p>
      )}

    </div>
  );
}