import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function Settings() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-8">
      <div className="container mx-auto max-w-4xl">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mb-6 text-primary hover:text-primary/80 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        <h1 className="mb-8">Settings</h1>

        <div className="neo-card">
          <p className="text-muted-foreground">Settings page - Coming soon...</p>
        </div>
      </div>
    </div>
  );
}
