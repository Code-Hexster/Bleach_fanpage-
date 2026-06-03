export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-soul-surface via-soul-bg to-soul-bg" />
      
      {/* Accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-soul-accent/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 text-center space-y-8 px-4">
        <div className="space-y-4">
          <h1 className="font-display text-6xl md:text-8xl font-bold tracking-tight">
            <span className="text-gradient">Soul Society</span>
            <br />
            <span className="text-soul-text">Field</span>
          </h1>
          <p className="font-lore text-xl md:text-2xl text-soul-muted italic max-w-lg mx-auto">
            Your gateway into the world of Bleach
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/characters"
            className="glass px-8 py-4 rounded-lg font-display font-semibold text-soul-accent hover:bg-soul-surface-hover transition-all duration-300 glow-border"
          >
            Explore Lore
          </a>
          <a
            href="/shinigami-creator"
            className="glass px-8 py-4 rounded-lg font-display font-semibold text-faction-espada hover:bg-soul-surface-hover transition-all duration-300 glow-border"
          >
            Build Your Shinigami
          </a>
          <a
            href="/quiz"
            className="glass px-8 py-4 rounded-lg font-display font-semibold text-faction-quincy hover:bg-soul-surface-hover transition-all duration-300 glow-border"
          >
            Enter the Arena
          </a>
        </div>

        <p className="text-soul-muted text-sm">
          ⚔️ 40+ Characters • 📚 Complete Arc Timeline • 🏆 Knowledge Arena • 🎴 Tier Lists
        </p>
      </div>
    </main>
  );
}
