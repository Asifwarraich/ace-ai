import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ToolsSection from '@/components/ToolsSection';
import AboutSection from '@/components/AboutSection';
import RequestToolForm from '@/components/RequestToolForm';
import Footer from '@/components/Footer';

const Index = () => {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main>
                <Hero />
                <ToolsSection />
                <AboutSection />
                <RequestToolForm />
            </main>
            <Footer />
        </div>
    );
};

export default Index;
