import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VideoAnalysisSection } from './components/VideoAnalysisSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { DoctorAndChannelSection } from './components/DoctorAndChannelSection';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import type { TreatmentId } from './data/clinicData';

export default function App() {
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<TreatmentId>('lip-filler');
  const [modalOpen, setModalOpen] = useState(false);
  const [presetTreatment, setPresetTreatment] = useState<string | undefined>(undefined);

  const handleOpenConsultation = (treatmentName?: string) => {
    setPresetTreatment(treatmentName);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-zinc-900">
      <Header onOpenConsultation={() => handleOpenConsultation()} />

      <main>
        <HeroSection onOpenConsultation={handleOpenConsultation} />

        <VideoAnalysisSection
          onSelectTreatment={setSelectedTreatmentId}
          onConsultTreatment={handleOpenConsultation}
        />

        <TreatmentsSection
          selectedTreatmentId={selectedTreatmentId}
          onSelectTreatment={setSelectedTreatmentId}
          onConsultTreatment={handleOpenConsultation}
        />

        <DoctorAndChannelSection />

        <ConsultationSection presetTreatment={presetTreatment} />
      </main>

      <Footer />

      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        presetTreatment={presetTreatment}
      />
    </div>
  );
}
