import type { UnlistenFn } from "@tauri-apps/api/event";

// Enums - Using const enums for better tree-shaking
export const enum MediaType {
  livestream = 0,
  movie = 1,
  serie = 2,
  group = 3,
  season = 4,
}

export const enum ViewMode {
  All = 0,
  Favorites = 1,
  Categories = 2,
  History = 3,
}

export const enum SourceType {
  M3U = 0,
  M3ULink = 1,
  Xtream = 2,
  Custom = 3,
  CustomImport = 4,
}

export const enum SortType {
  alphabeticalAscending = 0,
  alphabeticalDescending = 1,
  provider = 2,
}

export const enum NodeType {
  Category = 0,
  Series = 1,
  Season = 2,
}

export const enum FocusArea {
  ViewMode = 0,
  Filters = 1,
  Tiles = 2,
}

// Helper functions for SortType
export const SORT_TYPES = [0, 1, 2] as const; // alphabeticalAscending, alphabeticalDescending, provider

export function getSortTypeText(sortType?: SortType): string {
  switch (sortType) {
    case 0: // alphabeticalAscending
      return "Alphabetically asc";
    case 1: // alphabeticalDescending
      return "Alphabetically desc";
    case 2: // provider
      return "Provider";
    default:
      return "";
  }
}

// Interfaces
export interface EPG {
  epg_id: string;
  title: string;
  description: string;
  start_time: string;
  start_timestamp: number;
  end_time: string;
  has_archive: boolean;
  now_playing: boolean;
  timeshift_url?: string;
}

export interface Channel {
  id?: number;
  name?: string;
  group_id?: number;
  image?: string;
  url?: string;
  media_type?: MediaType;
  source_id?: number;
  favorite?: boolean;
  stream_id?: number;
  tv_archive?: boolean;
  current_epg?: EPG;
}

export interface Source {
  id?: number;
  name?: string;
  url?: string;
  username?: string;
  password?: string;
  source_type?: SourceType;
  enabled?: boolean;
  use_tvg_id?: boolean;
  user_agent?: string;
  max_streams?: number;
}

export interface Settings {
  recording_path?: string;
  use_stream_caching?: boolean;
  mpv_params?: string;
  default_view?: number;
  volume?: number;
  refresh_on_start?: boolean;
  restream_port?: number;
  enable_tray_icon?: boolean;
  zoom?: number;
  default_sort?: number;
  enable_hwdec?: boolean;
  always_ask_save?: boolean;
  enable_gpu?: boolean;
}

export interface Filters {
  query?: string;
  source_ids: number[];
  media_types: MediaType[];
  view_type: ViewMode;
  page: number;
  group_id?: number;
  series_id?: number;
  use_keywords: boolean;
  sort?: SortType;
  season?: number;
}

export interface Download {
  id: string;
  progress: number;
  name: string;
  url: string;
  unlisten?: UnlistenFn;
  onProgress?: (progress: number) => void;
  onComplete?: () => void;
}

export interface Group {
  id?: number;
  name?: string;
  image?: string;
  source_id?: number;
}

export interface IdName {
  id: number;
  name: string;
}

export interface Node {
  id: number;
  name: string;
  type: NodeType;
  query?: string;
}

export interface SetNodeDTO {
  id: number;
  name: string;
  type: NodeType;
  sourceId?: number;
}

// Local storage keys
export const LAST_SEEN_VERSION = "lastSeenVersion";

// Constants
export const PAGE_SIZE = 36;
