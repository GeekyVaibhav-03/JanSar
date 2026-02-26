import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import LifeEventCards from "@/components/landing/LifeEventCards";
import QuickAccessCards from "@/components/landing/QuickAccessCards";
import ChatBot from "@/components/chats/ChatBot";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <LifeEventCards />
      <QuickAccessCards />
      <Footer />
      <ChatBot />
    </div>
  );
};

export default Index;



