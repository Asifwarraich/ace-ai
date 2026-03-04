import { ArrowDown, GraduationCap, Users } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const Hero = () => {
    const { t } = useLang();

    return (
        <section
            className="
        relative overflow-hidden pt-32 pb-20
        bg-[radial-gradient(1100px_650px_at_50%_120px,rgba(56,189,248,0.22),transparent_70%),radial-gradient(900px_520px_at_18%_18%,rgba(99,102,241,0.18),transparent_65%),linear-gradient(180deg,#f8fbff_0%,#f2f7ff_40%,#ffffff_100%)]
        text-foreground
      "
        >
            {/* subtle premium noise */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22 opacity=%220.5%22/%3E%3C/svg%3E')]" />

            {/* Content */}
            <div className="container mx-auto px-4 relative z-10">
                <div className="mx-auto max-w-4xl text-center">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-card/70 px-4 py-2 text-sm font-medium text-foreground border border-border shadow-sm backdrop-blur animate-fade-up">
                        <Sparkles className="h-4 w-4" />
                        {t(
                            "Upptäck de bästa AI-verktygen för utbildning",
                            "Discover the best AI tools for education"
                        )}
                    </div>

                    <h1
                        className="mb-6 text-4xl font-bold tracking-tight animate-fade-up md:text-6xl lg:text-7xl"
                        style={{ animationDelay: "0.1s" }}
                    >
                        <span className="ace-dynamic">ACE</span>
                        <br />
                        <span className="text-lg font-medium text-muted-foreground md:text-2xl lg:text-3xl">
                            {t("AI Center for Education", "AI Center for Education")}
                        </span>
                    </h1>

                    <p
                        className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground animate-fade-up md:text-xl"
                        style={{ animationDelay: "0.2s" }}
                    >
                        {t(
                            "En utvald samling AI-drivna verktyg utformade för att hjälpa högskolestudenter studera smartare och lärare skapa engagerande innehåll.",
                            "A curated collection of AI-powered tools designed to help college students study smarter and teachers create engaging content."
                        )}
                    </p>

                    <div
                        className="mb-16 flex flex-col items-center justify-center gap-4 animate-fade-up sm:flex-row"
                        style={{ animationDelay: "0.3s" }}
                    >
                        <div className="flex items-center gap-2 rounded-xl bg-card/70 px-5 py-3 font-medium text-foreground border border-border shadow-sm backdrop-blur">
                            <GraduationCap className="h-5 w-5 text-sky-600" />
                            {t("För Studenter", "For Students")}
                        </div>

                        <div className="flex items-center gap-2 rounded-xl bg-card/70 px-5 py-3 font-medium text-foreground border border-border shadow-sm backdrop-blur">
                            <Users className="h-5 w-5 text-emerald-600" />
                            {t("För Lärare", "For Teachers")}
                        </div>
                    </div>

                    <a
                        href="#tools"
                        className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground animate-fade-up"
                        style={{ animationDelay: "0.4s" }}
                    >
                        <span>{t("Utforska Verktyg", "Explore Tools")}</span>
                        <ArrowDown className="h-4 w-4 animate-bounce" />
                    </a>
                </div>
            </div>
        </section>
    );
};

const Sparkles = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3v18M3 12h18M5.636 5.636l12.728 12.728M18.364 5.636L5.636 18.364" />
    </svg>
);

export default Hero;