import { useDownloadStore } from '@/stores/useDownloadStore';
import { X, Download as DownloadIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export function DownloadManager() {
  const { downloads, abortDownload } = useDownloadStore();

  const downloadsArray = Array.from(downloads.values());

  if (downloadsArray.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 w-96 max-h-96 bg-card border border-border rounded-lg shadow-2xl overflow-hidden z-50 animate-slide-up">
      {/* Header */}
      <div className="px-4 py-3 bg-muted border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <DownloadIcon className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-sm">
            Downloads ({downloadsArray.length})
          </h3>
        </div>
      </div>

      {/* Downloads List */}
      <div className="max-h-80 overflow-y-auto">
        {downloadsArray.map((download) => (
          <div
            key={download.id}
            className="px-4 py-3 border-b border-border/50 hover:bg-primary/5 transition-colors"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{download.name}</p>
                <p className="text-xs text-muted-foreground">
                  {download.progress}% complete
                </p>
              </div>
              <button
                onClick={() => abortDownload(download.id)}
                className="p-1 hover:bg-destructive/20 rounded transition-colors"
                aria-label="Cancel download"
              >
                <X className="w-4 h-4 text-destructive" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="relative h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full rounded-full transition-all duration-300 bg-primary"
                style={{ width: `${download.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
