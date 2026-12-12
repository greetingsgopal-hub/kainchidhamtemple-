import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import TopUtilityBar from './TopUtilityBar';
import Navbar from './Navbar';
import Footer from './Footer';
import ChecklistModal from './ChecklistModal';

export default function Layout() {
  const [checklistOpen, setChecklistOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-parchment text-charcoal">
      <TopUtilityBar />
      <Navbar onOpenChecklist={() => setChecklistOpen(true)} />

      <main className="no-print flex-1">
        <Outlet context={{ openChecklist: () => setChecklistOpen(true) }} />
      </main>

      <Footer onOpenChecklist={() => setChecklistOpen(true)} />

      <ChecklistModal isOpen={checklistOpen} onClose={() => setChecklistOpen(false)} />
    </div>
  );
}
