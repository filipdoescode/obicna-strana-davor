import SubscribeForm from "@/components/SubscribeForm";
import FeatureCard from "@/components/FeatureCard";

const features = [
  {
    icon: "✍️",
    title: "Thoughtful Writing",
    description:
      "Every issue is crafted with care — no fluff, no filler. Just ideas worth your time and attention.",
  },
  {
    icon: "📬",
    title: "Weekly Delivery",
    description:
      "Fresh insights land in your inbox every week. Consistent, reliable, and always something new.",
  },
  {
    icon: "🌱",
    title: "Grow Together",
    description:
      "Join a warm community of curious minds exploring creativity, business, and the art of living well.",
  },
  {
    icon: "🔒",
    title: "Privacy First",
    description:
      "Your email stays safe with us. We'll never sell or share your data — that's a promise.",
  },
  {
    icon: "🎁",
    title: "Exclusive Perks",
    description:
      "Subscribers get first access to resources, guides, and special offers we don't share anywhere else.",
  },
  {
    icon: "🚫",
    title: "Zero Spam",
    description:
      "We hate spam as much as you do. Unsubscribe in one click, any time, no questions asked.",
  },
];

const testimonials = [
  {
    quote:
      "This newsletter changed how I think about my mornings. Warm, inspiring, and never overwhelming.",
    name: "Sofia M.",
    role: "Designer",
    avatar: "S",
  },
  {
    quote:
      "I've subscribed to dozens of newsletters. This is the only one I actually read every single week.",
    name: "James K.",
    role: "Entrepreneur",
    avatar: "J",
  },
  {
    quote:
      "Like getting a thoughtful letter from a wise friend. Genuinely one of my favourite things in my inbox.",
    name: "Aria L.",
    role: "Writer",
    avatar: "A",
  },
];

export default function Home() {
  return (
    <div style={{ background: "#fdf8f0", minHeight: "100vh" }}>
      {/* Nav */}
      <nav
        className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 md:px-12"
        style={{
          background: "rgba(253, 248, 240, 0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(251, 191, 36, 0.15)",
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-bold text-sm"
            style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}
          >
            L
          </div>
          <span className="font-bold text-lg" style={{ color: "#292524" }}>
            Luminary
          </span>
        </div>
        <a
          href="#subscribe"
          className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-200"
          style={{
            background: "linear-gradient(135deg, #f59e0b, #f97316)",
            boxShadow: "0 2px 12px rgba(245, 158, 11, 0.35)",
          }}
        >
          Subscribe Free
        </a>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-28 md:px-12 text-center">
        {/* Background blobs */}
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(253,230,138,0.5), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute top-20 right-1/4 w-80 h-80 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(254,215,170,0.5), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-0 left-1/2 w-72 h-72 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(254,205,211,0.4), transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <div className="relative max-w-3xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-in-up"
            style={{
              background: "rgba(254, 243, 199, 0.8)",
              border: "1px solid rgba(251, 191, 36, 0.4)",
              color: "#92400e",
            }}
          >
            <span>✨</span>
            <span>Join 12,000+ curious readers</span>
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-in-up-1"
            style={{ color: "#292524" }}
          >
            Ideas that{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #d97706, #f97316, #f59e0b)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              warm
            </span>{" "}
            your week
          </h1>

          <p
            className="text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed animate-fade-in-up-2"
            style={{ color: "#78716c" }}
          >
            A weekly newsletter filled with thoughtful stories, creative
            inspiration, and practical wisdom — delivered to your inbox with love.
          </p>

          {/* CTA Form */}
          <div
            id="subscribe"
            className="max-w-md mx-auto p-8 rounded-3xl animate-fade-in-up-3"
            style={{
              background: "rgba(255, 252, 247, 0.9)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(251, 191, 36, 0.25)",
              boxShadow:
                "0 8px 40px rgba(217, 119, 6, 0.12), 0 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-5"
              style={{ color: "#d97706" }}
            >
              Free subscription
            </p>
            <SubscribeForm />
          </div>

          {/* Social proof */}
          <div className="mt-10 flex items-center justify-center gap-4 animate-fade-in-up-4">
            <div className="flex -space-x-2">
              {["#f59e0b", "#fb923c", "#f43f5e", "#a78bfa", "#34d399"].map(
                (color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: color }}
                  >
                    {["S", "J", "A", "M", "K"][i]}
                  </div>
                )
              )}
            </div>
            <p className="text-sm" style={{ color: "#78716c" }}>
              <span className="font-semibold" style={{ color: "#292524" }}>
                12,847
              </span>{" "}
              happy subscribers
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 md:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: "#292524" }}
            >
              Everything you&apos;d want in a newsletter
            </h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: "#78716c" }}>
              We&apos;ve thought hard about what makes reading enjoyable — and built all
              of it in.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <FeatureCard
                key={i}
                icon={f.icon}
                title={f.title}
                description={f.description}
                delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5}
              />
            ))}
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section className="px-6 py-20 md:px-12">
        <div className="max-w-5xl mx-auto">
          <div
            className="rounded-3xl p-10 md:p-16 text-center"
            style={{
              background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 40%, #fed7aa 100%)",
              border: "1px solid rgba(251, 191, 36, 0.3)",
            }}
          >
            <span className="text-5xl mb-6 block">📖</span>
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: "#78350f" }}
            >
              What&apos;s inside each issue?
            </h2>
            <p
              className="text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
              style={{ color: "#92400e" }}
            >
              Every Tuesday, you&apos;ll receive one carefully curated issue packed with
              ideas across creativity, productivity, culture, and mindful living.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {[
                {
                  emoji: "💡",
                  title: "The Big Idea",
                  body: "One deep concept explored from unexpected angles to spark fresh thinking.",
                },
                {
                  emoji: "🔖",
                  title: "3 Worth Reading",
                  body: "Handpicked articles, books, and links we genuinely loved this week.",
                },
                {
                  emoji: "🌿",
                  title: "Slow Moment",
                  body: "A small ritual, question, or practice to bring more presence to your day.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl"
                  style={{
                    background: "rgba(255, 255, 255, 0.6)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <span className="text-3xl block mb-3">{item.emoji}</span>
                  <h3
                    className="font-bold text-base mb-2"
                    style={{ color: "#78350f" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#92400e" }}>
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-20 md:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: "#292524" }}
            >
              Readers love it
            </h2>
            <p style={{ color: "#78716c" }}>
              Don&apos;t take our word for it — hear from our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="p-7 rounded-3xl"
                style={{
                  background: "rgba(255, 252, 247, 0.85)",
                  border: "1px solid rgba(251, 191, 36, 0.2)",
                  boxShadow: "0 4px 24px rgba(217, 119, 6, 0.08)",
                }}
              >
                <div className="flex gap-1 mb-4">
                  {Array(5)
                    .fill(0)
                    .map((_, j) => (
                      <span key={j} style={{ color: "#f59e0b" }}>
                        ★
                      </span>
                    ))}
                </div>
                <p
                  className="text-sm leading-relaxed mb-5 italic"
                  style={{ color: "#57534e" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm"
                    style={{
                      background: "linear-gradient(135deg, #f59e0b, #f97316)",
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "#292524" }}>
                      {t.name}
                    </p>
                    <p className="text-xs" style={{ color: "#a8a29e" }}>
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-24 md:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="text-6xl block mb-6 animate-float">☀️</span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "#292524" }}
          >
            Ready to brighten your week?
          </h2>
          <p
            className="text-lg mb-10 leading-relaxed"
            style={{ color: "#78716c" }}
          >
            Join thousands of readers who start their week with something
            worth thinking about. It&apos;s free, and always will be.
          </p>

          <div
            className="max-w-md mx-auto p-8 rounded-3xl"
            style={{
              background: "rgba(255, 252, 247, 0.9)",
              border: "1px solid rgba(251, 191, 36, 0.25)",
              boxShadow: "0 8px 40px rgba(217, 119, 6, 0.12)",
            }}
          >
            <SubscribeForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="px-6 py-10 md:px-12 text-center"
        style={{
          borderTop: "1px solid rgba(251, 191, 36, 0.2)",
        }}
      >
        <div className="flex items-center justify-center gap-2 mb-3">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-xs"
            style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}
          >
            L
          </div>
          <span className="font-bold" style={{ color: "#292524" }}>
            Luminary
          </span>
        </div>
        <p className="text-sm" style={{ color: "#a8a29e" }}>
          © {new Date().getFullYear()} Luminary Newsletter. Made with warmth.
        </p>
        <div className="flex justify-center gap-6 mt-4 text-sm" style={{ color: "#a8a29e" }}>
          <a href="#" className="hover:underline" style={{ color: "#78716c" }}>
            Privacy
          </a>
          <a href="#" className="hover:underline" style={{ color: "#78716c" }}>
            Unsubscribe
          </a>
          <a href="#" className="hover:underline" style={{ color: "#78716c" }}>
            Contact
          </a>
        </div>
      </footer>
    </div>
  );
}
