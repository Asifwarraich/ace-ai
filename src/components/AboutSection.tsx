import { BookOpen, Lightbulb, Shield } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';

const AboutSection = () => {
    const { t } = useLang();

    const features = [
        {
            icon: BookOpen,
            title: t('Utvalt för Utbildning', 'Curated for Education'),
            description: t(
                'Varje verktyg är handplockat specifikt för akademiskt bruk, för att säkerställa relevans för högskolestudenter och lärare.',
                'Every tool is hand-picked specifically for academic use, ensuring relevance for college students and teachers.'
            ),
        },
        {
            icon: Lightbulb,
            title: t('Håll Dig Uppdaterad', 'Stay Updated'),
            description: t(
                'Vi uppdaterar kontinuerligt vår samling med de senaste AI-verktygen som kan förbättra lärande och undervisning.',
                'We continuously update our collection with the latest AI tools that can enhance learning and teaching.'
            ),
        },
        {
            icon: Shield,
            title: t('Pålitliga Resurser', 'Trusted Resources'),
            description: t(
                'Alla listade verktyg kommer från välrenommerade leverantörer med bevisad erfarenhet inom utbildningsteknologi.',
                'All tools listed are from reputable providers with proven track records in educational technology.'
            ),
        },
    ];

    return (
        <section id="about" className="py-20 bg-muted/50">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        {t('Om', 'About')} <span className="text-gradient">ACE</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        {t(
                            'Vi tror på kraften hos AI att förändra utbildningen. Vårt uppdrag är att hjälpa studenter och lärare upptäcka de bästa AI-verktygen för att förbättra deras akademiska resa.',
                            'We believe in the power of AI to transform education. Our mission is to help students and teachers discover the best AI tools to enhance their academic journey.'
                        )}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="text-center p-6 rounded-2xl bg-card border border-border shadow-card hover:shadow-card-hover transition-all duration-300"
                        >
                            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-hero flex items-center justify-center">
                                <feature.icon className="w-7 h-7 text-primary-foreground" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
