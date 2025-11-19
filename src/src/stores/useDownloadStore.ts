import { create } from 'zustand';
import type { Download } from '@/types';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';

interface DownloadState {
  downloads: Map<string, Download>;
  addDownload: (id: string, name: string, url: string) => Promise<Download>;
  updateProgress: (id: string, progress: number) => void;
  abortDownload: (id: string) => Promise<void>;
  download: (id: string, path?: string) => Promise<void>;
  deleteDownload: (id: string) => void;
  getDownload: (id: string) => Download | undefined;
}

export const useDownloadStore = create<DownloadState>((set, get) => ({
  downloads: new Map(),

  addDownload: async (id, name, url) => {
    const download: Download = {
      id,
      name,
      url,
      progress: 0,
    };

    // Listen for progress updates
    const unlisten = await listen<number>(`progress-${id}`, (event) => {
      get().updateProgress(id, event.payload);
      download.onProgress?.(event.payload);
    });

    download.unlisten = unlisten;

    set((state) => {
      const newDownloads = new Map(state.downloads);
      newDownloads.set(id, download);
      return { downloads: newDownloads };
    });

    return download;
  },

  updateProgress: (id, progress) => {
    set((state) => {
      const download = state.downloads.get(id);
      if (!download) return state;

      const newDownloads = new Map(state.downloads);
      newDownloads.set(id, { ...download, progress });
      return { downloads: newDownloads };
    });
  },

  abortDownload: async (id) => {
    try {
      await invoke("abort_download", { downloadId: id });
      get().deleteDownload(id);
    } catch (e) {
      console.error("Failed to abort download:", e);
    }
  },

  download: async (id, path) => {
    const download = get().downloads.get(id);
    if (!download) return;

    try {
      await invoke("download", {
        downloadId: download.id,
        url: download.url,
        name: download.name,
        path,
      });
      console.log("Download completed successfully");
      download.onComplete?.();
    } catch (e) {
      if (e === "download aborted") {
        console.log("Download cancelled");
      } else {
        console.error("Download failed:", e);
      }
    }

    get().deleteDownload(id);
  },

  deleteDownload: (id) => {
    const download = get().downloads.get(id);
    if (download) {
      download.onComplete?.();
      try {
        download.unlisten?.();
      } catch (e) {
        console.error("Failed to unlisten:", e);
      }
    }

    set((state) => {
      const newDownloads = new Map(state.downloads);
      newDownloads.delete(id);
      return { downloads: newDownloads };
    });
  },

  getDownload: (id) => {
    return get().downloads.get(id);
  },
}));
