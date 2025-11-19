import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { invoke } from '@tauri-apps/api/core';
import { toast } from 'sonner';
import { Tv, LogIn, Trash2 } from 'lucide-react';
import type { Source } from '@/types';
import { SourceType } from '@/types';

export function Setup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    username: '',
    password: '',
    userAgent: '',
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.url.trim() || !formData.username.trim() || !formData.password.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      let url = formData.url.trim();

      // Add protocol if missing
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = `http://${url}`;
        toast.info('Since the given URL lacked a protocol, http was assumed');
      }

      // Check if we need to add /player_api.php
      const urlObj = new URL(url);
      if (urlObj.pathname === '/') {
        urlObj.pathname = '/player_api.php';
        url = urlObj.toString();
      }

      const source: Source = {
        name: formData.name.trim(),
        url: url,
        username: formData.username.trim(),
        password: formData.password.trim(),
        source_type: SourceType.Xtream,
        enabled: true,
        user_agent: formData.userAgent.trim() || undefined,
      };

      await invoke('get_xtream', { source });

      toast.success(`${source.name} successfully added`);
      navigate('/');
    } catch (error) {
      const errorMessage = typeof error === 'string' ? error : 'Invalid URL or credentials. Please try again';
      toast.error(errorMessage, { duration: 10000 });
      console.error('Full error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearDatabase = async () => {
    if (!window.confirm('Are you sure you want to clear the entire database? This will delete all sources, channels, and settings. This action cannot be undone.')) {
      return;
    }

    try {
      await invoke('delete_database');
      toast.success('Database cleared successfully. Please restart the application.');
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      toast.error('Failed to clear database');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-background">
      <div className="neo-card max-w-lg w-full">
        <div className="text-center mb-8">
          <Tv className="w-16 h-16 mx-auto mb-4 text-primary" />
          <h1 className="text-3xl mb-2">Welcome to Open TV</h1>
          <p className="text-muted-foreground">
            Add your Xtream codes to get started
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Source Name <span className="text-destructive">*</span>
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., My IPTV Provider"
              className="w-full px-4 py-2.5 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              disabled={loading}
              required
            />
          </div>

          <div>
            <label htmlFor="url" className="block text-sm font-medium mb-2">
              Server URL <span className="text-destructive">*</span>
            </label>
            <input
              id="url"
              type="text"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder="http://example.com:8080"
              className="w-full px-4 py-2.5 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              disabled={loading}
              required
            />
          </div>

          <div>
            <label htmlFor="username" className="block text-sm font-medium mb-2">
              Username <span className="text-destructive">*</span>
            </label>
            <input
              id="username"
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              placeholder="Your username"
              className="w-full px-4 py-2.5 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              disabled={loading}
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-2">
              Password <span className="text-destructive">*</span>
            </label>
            <input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Your password"
              className="w-full px-4 py-2.5 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              disabled={loading}
              required
            />
          </div>

          <div>
            <label htmlFor="userAgent" className="block text-sm font-medium mb-2">
              User-Agent <span className="text-muted-foreground text-xs">(optional)</span>
            </label>
            <input
              id="userAgent"
              type="text"
              value={formData.userAgent}
              onChange={(e) => setFormData({ ...formData, userAgent: e.target.value })}
              placeholder="Custom user agent"
              className="w-full px-4 py-2.5 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full neo-button flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="neo-spinner w-5 h-5 border-2"></div>
                <span>Connecting...</span>
              </>
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                <span>Login</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-border">
          <button
            onClick={handleClearDatabase}
            className="w-full px-4 py-2.5 bg-destructive/10 hover:bg-destructive/20 text-destructive border border-destructive/30 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium"
          >
            <Trash2 className="w-4 h-4" />
            Clear Database
          </button>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Remove all sources, channels, and settings
          </p>
        </div>
      </div>
    </div>
  );
}
