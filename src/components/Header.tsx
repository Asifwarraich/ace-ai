import { Globe } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const Header = () => {
    const { lang, toggleLang, t } = useLang();

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            {/* Glass overlay (subtle, no box-feel) */}
            <div className="backdrop-blur-xl bg-background/60">
                {/* thin line */}
                <div className="pointer-events-none h-px w-full bg-foreground/10" />

                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <a href="/" className="flex items-center gap-3">
                        <img src="/Ace.png" alt="ACE logo" className="w-10 h-10 object-contain" />
                        <div className="flex flex-col leading-tight">
                            <span className="text-lg font-bold text-foreground">ACE</span>
                            <span className="text-[10px] text-muted-foreground tracking-wide">
                                AI Center for Education
                            </span>
                        </div>
                    </a>

                    <div className="flex items-center gap-6">
                        <nav className="hidden md:flex items-center gap-6">
                            <a href="#tools" className="text-muted-foreground hover:text-foreground transition-colors">
                                {t("Verktyg", "Tools")}
                            </a>
                            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                                {t("Om oss", "About")}
                            </a>
                            <a href="#request" className="text-muted-foreground hover:text-foreground transition-colors">
                                {t("Föreslå verktyg", "Suggest Tool")}
                            </a>
                        </nav>

                        <button
                            onClick={toggleLang}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-full
                         bg-card/70 hover:bg-card
                         border border-border
                         text-sm font-semibold text-foreground
                         transition-colors shadow-sm"
                        >
                            <Globe className="w-4 h-4 text-muted-foreground" />
                            <span>{lang === "sv" ? "SE" : "EN"}</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;