import { useState } from "react";
import Navbar from "../components/landing/Navbar";
import HeroSection from "../components/landing/HeroSection";
import ProblemSection from "../components/landing/ProblemSection";
import DifferentiationSection from "../components/landing/DifferentiationSection";
import WhyHealthMount from "../components/landing/WhyHealthMount";
import ROISection from "../components/landing/ROISection";
import FinancialImpactChart from "../components/landing/FinancialImpactChart";
import ROICalculator from "../components/landing/ROICalculator";
import HowItWorks from "../components/landing/HowItWorks";
import ServicesSection from "../components/landing/ServicesSection";
import WhoItsFor from "../components/landing/WhoItsFor";
import TrustSection from "../components/landing/TrustSection";
import TeamSection from "../components/landing/TeamSection";
import FinalCTA from "../components/landing/FinalCTA";
import ConsultationForm from "../components/landing/ConsultationForm";
import ScheduleAssessmentForm from "../components/landing/ScheduleAssessmentForm";
import StickyCTA from "../components/landing/StickyCTA";
import LeadCaptureModal from "../components/landing/LeadCaptureModal";
import Footer from "../components/landing/Footer";
import ChatWidget from "../components/chat/ChatWidget";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSource, setModalSource] = useState("roi_model");

  const openModal = (source) => {
    setModalSource(source);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8]">
      <Navbar onOpenModal={openModal} />
      <HeroSection onOpenModal={openModal} />
      <ProblemSection />
      <DifferentiationSection />
      <WhyHealthMount />
      <ROISection />
      <FinancialImpactChart />
      <ROICalculator onOpenModal={openModal} />
      <HowItWorks />
      <ServicesSection />
      <WhoItsFor />
      <TrustSection />
      <TeamSection />
      <FinalCTA onOpenModal={openModal} />
      <ConsultationForm />
      <ScheduleAssessmentForm />
      <Footer />
      <StickyCTA onOpenModal={openModal} />
      <LeadCaptureModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        source={modalSource}
      />
      <ChatWidget />
    </div>
  );
}