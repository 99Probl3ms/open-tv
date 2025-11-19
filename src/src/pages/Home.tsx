import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { invoke } from '@tauri-apps/api/core';
import { open } from '@tauri-apps/plugin-dialog';
import { toast } from 'sonner';
import { useMemoryStore } from '@/stores/useMemoryStore';
import type { Channel, Source, Settings, Filters } from '@/types';
import { ViewMode, MediaType, SortType, PAGE_SIZE, SourceType, LAST_SEEN_VERSION } from '@/types';
import { ChannelTile } from '@/components/ChannelTile';
import { Search, Settings as SettingsIcon, Grid3x3, Heart, History, FolderOpen, Upload, ArrowLeft } from 'lucide-react';
import { getVersion } from '@tauri-apps/api/app';

export function Home() {
  const navigate = useNavigate();
  const searchRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const {
    channels,
    filters,
    setSources,
    setChannels,
    setFilters,
    addCustomSourceId,
    addXtreamSourceId,
    setReachedMax,
    reachedMax,
  } = useMemoryStore();

  useEffect(() => {
    initializeSources();
  }, []);

  const initializeSources = async () => {
    try {
      const [settings, sourcesData] = await Promise.all([
        invoke<Settings>('get_settings'),
        invoke<Source[]>('get_sources'),
      ]);

      // Apply zoom settings
      if (settings.zoom) {
        const { getCurrentWebview } = await import('@tauri-apps/api/webview');
        getCurrentWebview().setZoom(Math.trunc(settings.zoom * 100) / 10000);
      }

      const enabledSources = sourcesData.filter((s) => s.enabled);
      setSources(enabledSources);

      // Don't auto-redirect to setup anymore - let user navigate manually
      // if (sourcesData.length === 0) {
      //   navigate('/setup');
      //   return;
      // }

      // Check for version updates
      const version = await getVersion();
      if (localStorage.getItem(LAST_SEEN_VERSION) !== version) {
        useMemoryStore.setState({ appVersion: version });
        // TODO: Show What's New modal
      }

      // Categorize sources
      sourcesData
        .filter((s) => s.source_type === SourceType.Custom)
        .forEach((s) => s.id && addCustomSourceId(s.id));

      sourcesData
        .filter((s) => s.source_type === SourceType.Xtream)
        .forEach((s) => s.id && addXtreamSourceId(s.id));

      // Initialize filters
      const initialFilters: Filters = {
        source_ids: enabledSources.map((s) => s.id!),
        view_type: settings.default_view ?? ViewMode.Categories,
        media_types: [MediaType.livestream, MediaType.movie, MediaType.serie],
        page: 1,
        use_keywords: false,
        sort: settings.default_sort ?? SortType.provider,
      };

      setFilters(initialFilters);
      await loadChannels(initialFilters);
    } catch (error) {
      toast.error('Failed to initialize application');
      console.error(error);
      navigate('/setup');
    }
  };

  const loadChannels = async (filtersToUse?: Filters, loadMore = false) => {
    setLoading(true);
    const currentFilters = filtersToUse || filters;
    if (!currentFilters) return;

    try {
      const loadedChannels = await invoke<Channel[]>('search', {
        filters: currentFilters,
      });

      if (loadMore) {
        setChannels([...channels, ...loadedChannels]);
      } else {
        setChannels(loadedChannels);
      }

      setReachedMax(loadedChannels.length < PAGE_SIZE);
    } catch (error) {
      toast.error('Failed to load channels');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (!filters) return;

    const newFilters = { ...filters, query, page: 1 };
    setFilters(newFilters);
    await loadChannels(newFilters);
  };

  const switchViewMode = async (viewMode: ViewMode) => {
    if (!filters || viewMode === filters.view_type) return;

    const newFilters: Filters = {
      ...filters,
      view_type: viewMode,
      group_id: undefined,
      series_id: undefined,
      season: undefined,
      page: 1,
      query: '',
    };

    setSearchQuery('');
    setFilters(newFilters);
    await loadChannels(newFilters);
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (reachedMax || loading || !filters) return;

    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollTop + clientHeight >= scrollHeight * 0.75) {
      const newFilters = { ...filters, page: filters.page + 1 };
      setFilters(newFilters);
      loadChannels(newFilters, true);
    }
  };

  const handleCategoryClick = async (groupId: number) => {
    if (!filters) return;

    const newFilters: Filters = {
      ...filters,
      group_id: groupId,
      page: 1,
    };

    setFilters(newFilters);
    await loadChannels(newFilters);
  };

  const handleBackToCategories = async () => {
    if (!filters) return;

    const newFilters: Filters = {
      ...filters,
      group_id: undefined,
      page: 1,
    };

    setFilters(newFilters);
    await loadChannels(newFilters);
  };

  const handleImport = async () => {
    try {
      const file = await open({
        multiple: false,
        directory: false,
        title: 'Select Open TV export file',
        filters: [{ name: 'Open TV Files', extensions: ['otv', 'otvg'] }],
      });

      if (!file) return;

      toast.promise(
        invoke('import', { path: file, sourceId: null, nameOverride: null }),
        {
          loading: 'Importing file...',
          success: () => {
            // Reload sources and channels after import
            initializeSources();
            return 'Successfully imported file';
          },
          error: 'Failed to import file',
        }
      );
    } catch (error) {
      toast.error('Failed to open file dialog');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen relative z-10">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/95 border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold flex items-center gap-3">
              <span className="signal-dot"></span>
              Open TV
            </h1>
            <div className="flex items-center gap-2">
              <button
                onClick={handleImport}
                className="p-2.5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground border border-primary transition-colors"
                aria-label="Import"
                title="Import .otv or .otvg file"
              >
                <Upload className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigate('/setup')}
                className="p-2.5 rounded-lg bg-card hover:bg-muted border border-border transition-colors"
                aria-label="Setup"
                title="Go to Setup page"
              >
                <SettingsIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Breadcrumb / Back Button */}
          {filters?.group_id && (
            <div className="mb-4">
              <button
                onClick={handleBackToCategories}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card hover:bg-muted border border-border transition-colors text-sm font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Categories
              </button>
            </div>
          )}

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              ref={searchRef}
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search channels, movies, series..."
              className="w-full pl-12 pr-4 py-2.5 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* View Mode Selector */}
          <div className="flex gap-2 mt-4 flex-wrap">
            {[
              { mode: ViewMode.Categories, icon: FolderOpen, label: 'Categories' },
              { mode: ViewMode.All, icon: Grid3x3, label: 'All' },
              { mode: ViewMode.Favorites, icon: Heart, label: 'Favorites' },
              { mode: ViewMode.History, icon: History, label: 'History' },
            ].map(({ mode, icon: Icon, label }) => (
              <button
                key={mode}
                onClick={() => switchViewMode(mode)}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors text-sm font-medium ${
                  filters?.view_type === mode
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card hover:bg-muted border border-border'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Channel Grid */}
      <main
        className="container mx-auto px-6 py-8 overflow-y-auto"
        onScroll={handleScroll}
        style={{ height: 'calc(100vh - 240px)' }}
      >
        {loading && channels.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <div className="neo-spinner"></div>
          </div>
        ) : channels.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
            <Grid3x3 className="w-16 h-16 mb-4 opacity-50" />
            <p className="text-lg">No channels found</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-6">
              {channels.map((channel, index) => (
                <div
                  key={channel.id || index}
                  className="animate-fade-in"
                  style={{ animationDelay: `${(index % 12) * 50}ms` }}
                >
                  <ChannelTile channel={channel} onCategoryClick={handleCategoryClick} />
                </div>
              ))}
            </div>
            {loading && (
              <div className="flex justify-center mt-8">
                <div className="neo-spinner"></div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
