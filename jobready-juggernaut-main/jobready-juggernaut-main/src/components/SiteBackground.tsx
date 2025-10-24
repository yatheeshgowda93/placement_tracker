import React from "react";

export default function SiteBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated gradient layer */}
      <div className="absolute inset-0 bg-gradient-main" />

      {/* Aurora waves */}
      <div className="absolute -inset-x-20 top-0 h-[60vh] blur-3xl opacity-50 animate-rotate-3d"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 50%, rgba(99,102,241,0.5), transparent 60%), radial-gradient(50% 50% at 30% 30%, rgba(236,72,153,0.4), transparent 60%), radial-gradient(50% 50% at 70% 70%, rgba(59,130,246,0.4), transparent 60%)",
        }}
      />

      {/* Floating blobs */}
      <div className="absolute left-[-10%] top-[20%] w-[35vw] h-[35vw] rounded-full animate-float"
        style={{ background: "radial-gradient(circle, rgba(236,72,153,0.25), transparent 60%)", filter: "blur(20px)" }}
      />
      <div className="absolute right-[-10%] top-[10%] w-[40vw] h-[40vw] rounded-full animate-float"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 60%)", filter: "blur(30px)", animationDelay: "1.5s" }}
      />
      <div className="absolute left-[20%] bottom-[-10%] w-[30vw] h-[30vw] rounded-full animate-float"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.25), transparent 60%)", filter: "blur(25px)", animationDelay: "0.8s" }}
      />

      {/* Subtle grid overlay */}
      <svg className="absolute inset-0 opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}



