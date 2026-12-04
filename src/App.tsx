import {useState} from 'react';
import {DetailModal, type ActivePanel} from './components/DetailModal';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {ScrubVideo} from './components/ScrubVideo';

export default function App() {
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  return (
    <div id="top" className="relative min-h-screen w-full overflow-hidden">
      <ScrubVideo />
      <Navbar onSelectSection={(section) => setActivePanel(section)} />
      <Hero onSelectAction={(action) => setActivePanel(action)} />
      <DetailModal
        activePanel={activePanel}
        onClose={() => setActivePanel(null)}
      />
    </div>
  );
}
