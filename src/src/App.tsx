import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Home } from './pages/Home';
import { Settings } from './pages/Settings';
import { Setup } from './pages/Setup';
import { DownloadManager } from './components/DownloadManager';
import { useDownloadStore } from './stores/useDownloadStore';
import './index.css';

function App() {
  const downloads = useDownloadStore((state) => state.downloads);

  // Prevent right-click context menu except on specific elements
  const handleContextMenu = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (!target.closest('[data-allow-context-menu]')) {
      e.preventDefault();
    }
  };

  return (
    <div onContextMenu={handleContextMenu} className="min-h-screen relative">
      <Toaster
        position="bottom-right"
        theme="dark"
        toastOptions={{
          style: {
            background: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            color: 'hsl(var(--foreground))',
          },
        }}
      />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/setup" element={<Setup />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>

      {/* Download Manager - shown when there are active downloads */}
      {downloads.size > 0 && <DownloadManager />}
    </div>
  );
}

export default App;
