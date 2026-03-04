import { ExternalLink } from 'lucide-react';
import type { AITool } from '@/data/aiTools';
import { cn } from '@/lib/utils';
import { useLang } from '@/context/LanguageContext';

interface ToolCardProps {
    tool: AITool;
    index: number;
}

const ToolCard = ({ tool, index }: ToolCardProps) => {
    const { lang, t } = useLang();

    const categoryColors = {
        student: 'bg-student/10 text-student border-student/20',
        teacher: 'bg-teacher/10 text-teacher border-teacher/20',
        both: 'bg-both/10 text-both border-both/20',
    };

    const categoryLabels = {
        student: t('Studenter', 'Students'),
        teacher: t('Lärare', 'Teachers'),
        both: t('Båda', 'Both'),
    };

    return (
        <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block animate-scale-in"
            style={{ animationDelay: `${index * 0.05}s` }}
        >
            <div className="h-full p-6 bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">

                {/* Top */}
                <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl">{tool.icon}</span>

                    <ExternalLink className="w-5 h-5 text-muted-foreground opacity-40 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {tool.name}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {lang === 'sv' ? tool.descriptionSv : tool.descriptionEn}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {tool.tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-1 bg-muted rounded-md text-xs text-muted-foreground"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Bottom */}
                <div className="pt-4 border-t border-border flex items-center justify-between">

                    <span
                        className={cn(
                            'inline-flex px-3 py-1 rounded-full text-xs font-medium border',
                            categoryColors[tool.category]
                        )}
                    >
                        {categoryLabels[tool.category]}
                    </span>

                    {/* Button */}
                    <div className="px-3 py-1.5 text-xs font-medium bg-primary text-primary-foreground rounded-lg group-hover:opacity-90 transition">
                        {t("Gå till sidan", "Visit site")}
                    </div>

                </div>

            </div>
        </a>
    );
};

export default ToolCard;