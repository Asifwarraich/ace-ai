import { useState } from 'react';
import { aiTools, type ToolCategory } from '@/data/aiTools';
import ToolCard from './ToolCard';
import { cn } from '@/lib/utils';
import { useLang } from '@/context/LanguageContext';

type FilterOption = 'all' | ToolCategory;

const ToolsSection = () => {
    const [filter, setFilter] = useState<FilterOption>('all');
    const { t } = useLang();

    const filters: { label: string; value: FilterOption }[] = [
        { label: t('Alla verktyg', 'All Tools'), value: 'all' },
        { label: t('För Studenter', 'For Students'), value: 'student' },
        { label: t('För Lärare', 'For Teachers'), value: 'teacher' },
        { label: t('För Båda', 'For Both'), value: 'both' },
    ];

    const filteredTools = aiTools.filter((tool) => {
        if (filter === 'all') return true;
        return tool.category === filter;
    });

    return (
        <section id="tools" className="py-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        {t('AI-verktyg Samling', 'AI Tools Collection')}
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        {t(
                            'Utforska vårt utvalda urval av AI-drivna verktyg för att förbättra din utbildningsupplevelse.',
                            'Browse our curated selection of AI-powered tools to enhance your educational experience.'
                        )}
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {filters.map((f) => (
                        <button
                            key={f.value}
                            onClick={() => setFilter(f.value)}
                            className={cn(
                                'px-5 py-2.5 rounded-xl font-medium transition-all duration-200',
                                filter === f.value
                                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            )}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTools.map((tool, index) => (
                        <ToolCard key={tool.id} tool={tool} index={index} />
                    ))}
                </div>

                {filteredTools.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        {t('Inga verktyg hittades för denna kategori.', 'No tools found for this category.')}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ToolsSection;
