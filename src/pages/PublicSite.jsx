import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TrustSealsBar from '../components/TrustSealsBar';
import AboutSection from '../components/AboutSection';
import BusinessGrid from '../components/BusinessGrid';
import TestimonialsSection from '../components/TestimonialsSection';
import BusinessDetailModal from '../components/BusinessDetailModal';
import LeadershipSection from '../components/LeadershipSection';
import LocationsSection from '../components/LocationsSection';
import ContactSection from '../components/ContactSection';
import PartnerModal from '../components/PartnerModal';
import Footer from '../components/Footer';
import FloatingContactBar from '../components/FloatingContactBar';

export default function PublicSite() {
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [inquiryTargetBusinessName, setInquiryTargetBusinessName] = useState('');

  const handleOpenPartnerModal = () => setPartnerModalOpen(true);
  const handleClosePartnerModal = () => setPartnerModalOpen(false);
  const handleSelectCompany = (company) => setSelectedCompany(company);
  const handleCloseBusinessModal = () => setSelectedCompany(null);

  const handleInquireCompany = (company) => {
    setInquiryTargetBusinessName(company.name);
    setSelectedCompany(null);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans selection:bg-amber-100 selection:text-amber-900 pb-20 sm:pb-0 overflow-x-clip">
      <Navbar
        onOpenPartnerModal={handleOpenPartnerModal}
        onSelectCompany={handleSelectCompany}
      />

      <main className="flex-1">
        <Hero />

        <TrustSealsBar />

        <AboutSection onOpenPartnerModal={handleOpenPartnerModal} />

        <BusinessGrid onSelectCompany={handleSelectCompany} />

        <TestimonialsSection />

        <LeadershipSection />

        <LocationsSection onSelectCompany={handleSelectCompany} />

        <ContactSection preSelectedBusinessName={inquiryTargetBusinessName} />
      </main>

      <Footer onSelectCompany={handleSelectCompany} />

      <FloatingContactBar />

      <BusinessDetailModal
        company={selectedCompany}
        isOpen={Boolean(selectedCompany)}
        onClose={handleCloseBusinessModal}
        onInquireCompany={handleInquireCompany}
      />

      <PartnerModal
        isOpen={partnerModalOpen}
        onClose={handleClosePartnerModal}
      />
    </div>
  );
}
