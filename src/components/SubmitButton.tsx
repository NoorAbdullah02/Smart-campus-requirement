'use client';

interface SubmitButtonProps {
    isPending: boolean;
    text?: string;
    pendingText?: string;
    className?: string;
}

export default function SubmitButton({
    isPending,
    text = "Submit",
    pendingText = "Processing...",
    className = ""
}: SubmitButtonProps) {
    return (
        <button
            type="submit"
            disabled={isPending}
            className={`
        relative w-full overflow-hidden group
        px-8 py-4 bg-indigo-600 rounded-2xl
        text-white font-black text-sm uppercase tracking-[0.2em]
        shadow-[0_20px_40px_-15px_rgba(79,70,229,0.3)]
        hover:shadow-[0_25px_50px_-12px_rgba(79,70,229,0.4)]
        hover:-translate-y-1 active:scale-95 active:translate-y-0
        transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
        >
            <div className="relative z-10 flex items-center justify-center gap-3">
                {isPending ? (
                    <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>{pendingText}</span>
                    </>
                ) : (
                    <>
                        <span>{text}</span>
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </>
                )}
            </div>

            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
        </button>
    );
}
