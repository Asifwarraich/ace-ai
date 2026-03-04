import { useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Send } from "lucide-react";

const RequestToolForm = () => {
    const { t } = useLang();
    const [formData, setFormData] = useState({
        toolName: "",
        toolUrl: "",
        category: "",
        bestAt: "",
        description: "",
        submitterEmail: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.toolName.trim() || !formData.category || !formData.description.trim()) {
            toast.error(t("Vänligen fyll i alla obligatoriska fält.", "Please fill in all required fields."));
            return;
        }

        toast.success(
            t(
                "Tack! Ditt förslag har skickats. Vi granskar det snart.",
                "Thank you! Your suggestion has been submitted. We'll review it soon."
            )
        );

        setFormData({
            toolName: "",
            toolUrl: "",
            category: "",
            bestAt: "",
            description: "",
            submitterEmail: "",
        });
    };

    const handleChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const categoryOptions = [
        { value: "student", label: t("För Studenter", "For Students") },
        { value: "teacher", label: t("För Lärare", "For Teachers") },
        { value: "both", label: t("För Båda", "For Both") },
    ];

    return (
        <section
            id="request"
            className="
        relative overflow-hidden py-24
        bg-[radial-gradient(1000px_520px_at_20%_10%,rgba(56,189,248,0.18),transparent_60%),radial-gradient(900px_520px_at_85%_25%,rgba(168,85,247,0.14),transparent_58%),linear-gradient(180deg,#ffffff_0%,#f7fbff_45%,#ffffff_100%)]
        text-foreground
      "
        >
            {/* soft transition from previous section */}
    

            {/* subtle premium noise */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.06]
          bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22 opacity=%220.6%22/%3E%3C/svg%3E')]"
            />

            <div className="container mx-auto px-4 relative">
                <div className="max-w-2xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center rounded-full border border-border bg-card/70 px-4 py-2 text-sm text-muted-foreground backdrop-blur">
                            {t("Föreslå ett Verktyg", "Suggest a Tool")}
                        </div>

                        <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
                            {t("Föreslå ett Verktyg", "Suggest a Tool")}
                        </h2>

                        <p className="mt-3 text-muted-foreground">
                            {t(
                                "Känner du till ett AI-verktyg som borde finnas med? Berätta för oss så lägger vi till det!",
                                "Know an AI tool that should be listed? Tell us about it and we'll add it!"
                            )}
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="
              space-y-6 rounded-3xl border border-border
              bg-card/80 backdrop-blur
              shadow-[0_22px_70px_-36px_rgba(2,6,23,0.25)]
              ring-1 ring-black/5
              p-8 md:p-10
              transition-transform duration-300
              hover:translate-y-[-2px]
            "
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    {t("Verktygets namn", "Tool Name")} <span className="text-muted-foreground">*</span>
                                </label>
                                <Input
                                    value={formData.toolName}
                                    onChange={(e) => handleChange("toolName", e.target.value)}
                                    placeholder={t("T.ex. ChatGPT", "E.g. ChatGPT")}
                                    maxLength={100}
                                    className="
                    bg-background/70 border-border
                    focus-visible:ring-2 focus-visible:ring-ring/30
                  "
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">{t("Webbadress", "Website URL")}</label>
                                <Input
                                    value={formData.toolUrl}
                                    onChange={(e) => handleChange("toolUrl", e.target.value)}
                                    placeholder="https://..."
                                    maxLength={255}
                                    className="
                    bg-background/70 border-border
                    focus-visible:ring-2 focus-visible:ring-ring/30
                  "
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">
                                {t("Kategori", "Category")} <span className="text-muted-foreground">*</span>
                            </label>

                            <div className="flex flex-wrap gap-2">
                                {categoryOptions.map((cat) => {
                                    const active = formData.category === cat.value;
                                    return (
                                        <button
                                            key={cat.value}
                                            type="button"
                                            onClick={() => handleChange("category", cat.value)}
                                            className={[
                                                "px-4 py-2 rounded-xl text-sm font-medium border transition-all",
                                                "shadow-sm",
                                                active
                                                    ? "bg-primary text-primary-foreground border-primary shadow-[0_14px_40px_-26px_hsl(var(--primary)/0.6)]"
                                                    : "bg-muted text-muted-foreground border-border hover:bg-muted/80 hover:text-foreground",
                                            ].join(" ")}
                                        >
                                            {cat.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">
                                {t("Vad är verktyget bäst på?", "What is the tool best at?")}
                            </label>
                            <Input
                                value={formData.bestAt}
                                onChange={(e) => handleChange("bestAt", e.target.value)}
                                placeholder={t("T.ex. Sammanfatta forskningsartiklar", "E.g. Summarizing research papers")}
                                maxLength={200}
                                className="
                  bg-background/70 border-border
                  focus-visible:ring-2 focus-visible:ring-ring/30
                "
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">
                                {t("Beskrivning", "Description")} <span className="text-muted-foreground">*</span>
                            </label>
                            <Textarea
                                value={formData.description}
                                onChange={(e) => handleChange("description", e.target.value)}
                                placeholder={t(
                                    "Berätta varför detta verktyg är användbart för studenter eller lärare...",
                                    "Tell us why this tool is useful for students or teachers..."
                                )}
                                maxLength={1000}
                                rows={5}
                                className="
                  bg-background/70 border-border
                  focus-visible:ring-2 focus-visible:ring-ring/30
                "
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">
                                {t("Din e-post (valfritt)", "Your Email (optional)")}
                            </label>
                            <Input
                                type="email"
                                value={formData.submitterEmail}
                                onChange={(e) => handleChange("submitterEmail", e.target.value)}
                                placeholder={t("namn@exempel.se", "name@example.com")}
                                maxLength={255}
                                className="
                  bg-background/70 border-border
                  focus-visible:ring-2 focus-visible:ring-ring/30
                "
                            />
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            className="
                w-full gap-2
                shadow-[0_18px_55px_-34px_hsl(var(--primary)/0.55)]
              "
                        >
                            <Send className="w-4 h-4" />
                            {t("Skicka Förslag", "Submit Suggestion")}
                        </Button>

                        <p className="text-xs text-muted-foreground text-center">
                            {t(
                                "Genom att skicka in godkänner du att vi kan granska och publicera verktyget.",
                                "By submitting, you agree we may review and publish the tool."
                            )}
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default RequestToolForm;