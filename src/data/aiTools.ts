export type ToolCategory = 'student' | 'teacher' | 'both';

export interface AITool {
    id: string;
    name: string;
    descriptionSv: string;
    descriptionEn: string;
    category: ToolCategory;
    tags: string[];
    url: string;
    icon: string;
}

export const aiTools: AITool[] = [
    {
        id: 'chatgpt',
        name: 'ChatGPT',
        descriptionSv: 'AI-assistent för skrivhjälp, förklaringar, brainstorming och svar på frågor inom alla ämnen.',
        descriptionEn: 'AI assistant for writing help, explanations, brainstorming, and answering questions on any subject.',
        category: 'both',
        tags: ['Skrivande', 'Forskning', 'Frågor'],
        url: 'https://chat.openai.com',
        icon: '💬',
    },
    {
        id: 'deepl',
        name: 'DeepL',
        descriptionSv: 'AI-driven översättningstjänst som levererar naturliga och exakta översättningar mellan många språk.',
        descriptionEn: 'AI-powered translation service delivering natural and accurate translations across many languages.',
        category: 'both',
        tags: ['Översättning', 'Språk', 'Skrivande'],
        url: 'https://www.deepl.com',
        icon: '🌐',
    },
    {
        id: 'notebooklm',
        name: 'NotebookLM',
        descriptionSv: 'Googles AI-anteckningsverktyg som sammanfattar dokument, svarar på frågor och hjälper dig förstå komplexa texter.',
        descriptionEn: 'Google\'s AI notebook tool that summarizes documents, answers questions, and helps you understand complex texts.',
        category: 'student',
        tags: ['Anteckningar', 'Sammanfattning', 'Forskning'],
        url: 'https://notebooklm.google.com',
        icon: '📓',
    },
    {
        id: 'canva-ai',
        name: 'Canva AI',
        descriptionSv: 'Designa presentationer, arbetsblad och utbildningsmaterial med AI-drivna verktyg.',
        descriptionEn: 'Design presentations, worksheets, and educational materials with AI-powered tools.',
        category: 'teacher',
        tags: ['Design', 'Presentationer', 'Material'],
        url: 'https://www.canva.com',
        icon: '🎨',
    },
    {
        id: 'photomath',
        name: 'Photomath',
        descriptionSv: 'Skanna matteproblem med kameran och få steg-för-steg-lösningar direkt.',
        descriptionEn: 'Scan math problems with your camera and get step-by-step solutions instantly.',
        category: 'student',
        tags: ['Matte', 'Problemlösning', 'Handledning'],
        url: 'https://photomath.com',
        icon: '📐',
    },
    {
        id: 'consensus',
        name: 'Consensus',
        descriptionSv: 'AI-sökmotor specifikt för vetenskapliga forskningsartiklar med evidensbaserade svar.',
        descriptionEn: 'AI search engine specifically for scientific research papers with evidence-based answers.',
        category: 'both',
        tags: ['Forskning', 'Akademiskt', 'Artiklar'],
        url: 'https://consensus.app',
        icon: '🔬',
    },
];
