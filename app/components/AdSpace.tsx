interface AdSpaceProps {
  size?: "small" | "medium" | "large" | "banner";
  className?: string;
}

export default function AdSpace({ 
  size = "medium", 
  className = "" 
}: AdSpaceProps) {
  const sizeClasses = {
    small: "h-32",
    medium: "h-64",
    large: "h-96",
    banner: "h-24",
  };

  return (
    <div
      className={`w-full rounded-xl border-2 border-dashed border-slate-300 bg-gradient-to-br from-slate-50 to-slate-100 ${sizeClasses[size]} ${className}`}
    >
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="mb-2 text-2xl">📢</div>
          <p className="text-xs font-medium text-slate-500">
            Quảng Cáo
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {size === "small" && "250x100"}
            {size === "medium" && "300x250"}
            {size === "large" && "300x600"}
            {size === "banner" && "728x90"}
          </p>
        </div>
      </div>
    </div>
  );
}

