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
            <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22 opacity=%220.5%22/%3E%3C/svg%3E')]" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="mx-auto max-w-4xl text-center">
                    <img
                        src="/Ace.png"
                        alt="ACE Logo"
                        className="mx-auto mb-6 h-24 w-24 animate-float drop-shadow-xl"
                    />

                    <h1 className="mb-6 text-6xl md:text-8xl font-bold ace-dynamic">
                        ACE
                    </h1>

                    <p className="mx-auto mb-10 max-w-2xl text-lg md:text-xl text-muted-foreground">
                        {t(
                            "En utvald samling AI-drivna verktyg utformade för att hjälpa högskolestudenter studera smartare och lärare skapa engagerande innehåll.",
                            "A curated collection of AI-powered tools designed to help college students study smarter and teachers create engaging content."
                        )}
                    </p>

                    <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
                        className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <span>{t("Utforska Verktyg", "Explore Tools")}</span>
                        <ArrowDown className="h-4 w-4 animate-bounce" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;