export default function Loading() {
  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center animate-pulse">
          <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-white">
            <circle cx="12" cy="12" r="10" fill="currentColor" />
            <path
              d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
              stroke="rgba(0,0,0,0.3)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M12 6l-2 2 2 2 2-2-2-2zM6 12l2-2 2 2-2 2-2-2zM14 12l2-2 2 2-2 2-2-2zM12 14l-2 2 2 2 2-2-2-2z"
              fill="rgba(0,0,0,0.2)"
            />
          </svg>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-accent-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="w-2 h-2 bg-accent-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="w-2 h-2 bg-accent-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  );
}
