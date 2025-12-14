import { Zap } from "lucide-react";

export function Header() {
  return (
    <header className="relative py-12 text-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-cyber-grid bg-[size:50px_50px] opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      
      {/* Content */}
      <div className="relative z-10 space-y-4">
        {/* Logo/Icon */}
        <div className="flex justify-center">
          <div className="relative p-4">
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse-glow" />
            <div className="relative p-3 bg-card border border-primary/50 rounded-2xl shadow-[0_0_30px_hsl(var(--primary)/0.3)]">
              <Zap className="w-10 h-10 text-primary" />
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="font-display text-5xl md:text-7xl font-black tracking-tight">
          <span className="text-foreground">Poké</span>
          <span className="text-primary text-glow-cyan">Dex</span>
        </h1>
        
        {/* Subtitle */}
        <p className="font-mono text-sm md:text-base text-muted-foreground tracking-widest uppercase">
          <span className="text-secondary">Advanced</span>
          {" // "}
          <span className="text-primary">Search</span>
          {" // "}
          <span className="text-accent">System</span>
        </p>

        {/* Decorative line */}
        <div className="flex justify-center items-center gap-4 pt-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
      </div>
    </header>
  );
}
