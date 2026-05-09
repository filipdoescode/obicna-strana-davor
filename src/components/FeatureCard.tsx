"use client";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  delay: number;
}

export default function FeatureCard({ icon, title, description, delay }: FeatureCardProps) {
  const delayClass = `animate-fade-in-up-${delay}`;

  return (
    <div
      className={`p-7 rounded-3xl ${delayClass}`}
      style={{
        background: "rgba(255, 252, 247, 0.85)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(251, 191, 36, 0.2)",
        boxShadow: "0 4px 24px rgba(217, 119, 6, 0.08), 0 1px 4px rgba(0,0,0,0.04)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 12px 40px rgba(217, 119, 6, 0.14), 0 2px 8px rgba(0,0,0,0.06)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 4px 24px rgba(217, 119, 6, 0.08), 0 1px 4px rgba(0,0,0,0.04)";
      }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4"
        style={{ background: "linear-gradient(135deg, #fef3c7, #fed7aa)" }}
      >
        {icon}
      </div>
      <h3 className="font-bold text-lg mb-2" style={{ color: "#292524" }}>
        {title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: "#78716c" }}>
        {description}
      </p>
    </div>
  );
}
