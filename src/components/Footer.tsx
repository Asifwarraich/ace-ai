import { useLang } from "@/context/LanguageContext";

const Footer = () => {
    const { t } = useLang();

    return (
        <footer className="relative border-t border-gray-200 bg-white">
            {/* Subtle top glow */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-blue-50/60 to-transparent" />

            <div className="container mx-auto px-4 py-10">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    {/* Brand */}
                    <a href="/" className="flex items-center gap-3">
                        <img
                            src="/Ace.png"
                            alt="ACE logo"
                            className="h-9 w-9 rounded-lg object-contain"
                        />
                        <div className="leading-tight">
                            <div className="text-sm font-semibold tracking-tight text-gray-900">
                                ACE
                            </div>
                            <div className="text-xs text-gray-500">AI Center for Education</div>
                        </div>
                    </a>

                    {/* Links */}
                    <nav className="flex flex-wrap items-center gap-2 md:gap-3">
                        <a
                            href="#tools"
                            className="rounded-full px-3 py-1.5 text-sm text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                        >
                            {t("Verktyg", "Tools")}
                        </a>
                        <a
                            href="#about"
                            className="rounded-full px-3 py-1.5 text-sm text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                        >
                            {t("Om oss", "About")}
                        </a>
                        <a
                            href="#request"
                            className="rounded-full px-3 py-1.5 text-sm text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                        >
                            {t("Föreslå", "Suggest")}
                        </a>
                    </nav>
                </div>

                {/* Bottom row */}
                <div className="mt-8 flex flex-col gap-2 border-t border-gray-200 pt-6 md:flex-row md:items-center md:justify-between">
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} ACE — AI Center for Education.{" "}
                        {t(
                            "Hjälper studenter och lärare att utnyttja AI för utbildning.",
                            "Helping students and teachers leverage AI for education."
                        )}
                    </p>

                    <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className="hidden md:inline">•</span>
                        <span>{t("Byggd för utbildning", "Built for education")}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;