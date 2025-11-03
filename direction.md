# COMPREHENSIVE FRONTEND COMPONENT INVENTORY - Open TV Angular Application

## TABLE OF CONTENTS
1. [Routing Structure](#routing-structure)
2. [Services (3 Total)](#services-3-total)
3. [Data Models (23 Total)](#data-models-23-total)
4. [Components (20 Total)](#components-20-total)
5. [Complete Backend API Inventory (64 API Calls)](#complete-backend-api-inventory-64-api-calls)
6. [Component Hierarchy](#component-hierarchy)
7. [Data Flow Summary](#data-flow-summary)
8. [Key Features](#key-features)

---

## ROUTING STRUCTURE
**File:** `C:\Users\sam\Github\open-tv\src\app\app-routing.module.ts` (Lines 7-11)

**Routes:**
1. `""` (root) → HomeComponent
2. `"setup"` → SetupComponent
3. `"settings"` → SettingsComponent

---

## SERVICES (3 Total)

### 1. DownloadService
**File:** `C:\Users\sam\Github\open-tv\src\app\download.service.ts`

**Purpose:** Manages file downloads with progress tracking

**Backend API Calls:**
- `invoke("abort_download", { downloadId })` - Line 40
- `invoke("download", { downloadId, url, name, path })` - Line 54

**Data Models Used:**
- Download (local model)

**State Management:**
- `Downloads: Map<String, Download>` - Stores active downloads
- Uses RxJS Subjects for progress updates and completion events
- Listens to Tauri events: `progress-${download.id}`

**Methods:**
- `addDownload()` - Creates download, sets up event listener
- `abortDownload()` - Cancels download
- `download()` - Executes download
- `deleteDownload()` - Cleanup

---

### 2. ErrorService
**File:** `C:\Users\sam\Github\open-tv\src\app\error.service.ts`

**Purpose:** Centralized error handling and notifications

**Backend API Calls:** None (UI only)

**Dependencies:**
- NgbModal (Bootstrap modals)
- ToastrService (toast notifications)

**Methods:**
- `handleError()` - Shows toast with error, opens ErrorModalComponent on click
- `info()` - Info toast
- `success()` - Success toast

---

### 3. MemoryService
**File:** `C:\Users\sam\Github\open-tv\src\app\memory.service.ts`

**Purpose:** Application-wide state management

**Backend API Calls:**
- `invoke("is_container")` - Line 24 - Checks if running in container
- `invoke("get_epg_ids")` - Line 70 - Gets watched EPG IDs

**State Properties:**
- `SetNode: Subject<SetNodeDTO>` - Navigation state
- `SetFocus: Subject<number>` - Focus management
- `Sort: BehaviorSubject<[number, boolean]>` - Sorting state
- `Sources: Source[]` - Active sources
- `Loading: boolean` - Global loading state
- `Refresh: Subject<boolean>` - Refresh trigger
- `RefreshSources: Subject<boolean>` - Source refresh trigger
- `CustomSourceIds: Set<number>` - Custom source IDs
- `XtreamSourceIds: Set<number>` - Xtream source IDs
- `ModalRef?: NgbModalRef` - Active modal reference
- `Watched_epgs: Set<string>` - Watched EPG IDs
- `AppVersion?: string` - Application version
- `trayEnabled?: boolean` - Tray icon setting
- `IsContainer?: boolean` - Container check
- `AlwaysAskSave?: boolean` - Save dialog preference

**Methods:**
- `tryIPC()` - Wrapper for IPC calls with error handling
- `get_epg_ids()` - Fetches EPG IDs
- Download tracking methods

---

## DATA MODELS (23 Total)

### Core Models

**1. Channel** - `C:\Users\sam\Github\open-tv\src\app\models\channel.ts`
```typescript
{
  id?: number
  name?: string
  group_id?: number
  image?: string
  url?: string
  media_type?: MediaType
  source_id?: number
  favorite?: boolean
  stream_id?: number
  tv_archive?: boolean
  current_epg?: EPG
}
```

**2. Source** - `C:\Users\sam\Github\open-tv\src\app\models\source.ts`
```typescript
{
  id?: number
  name?: string
  url?: string
  username?: string
  password?: string
  source_type?: SourceType
  enabled?: boolean
  use_tvg_id?: boolean
  user_agent?: string
  max_streams?: number
}
```

**3. Group** - `C:\Users\sam\Github\open-tv\src\app\models\group.ts`
```typescript
{
  id?: number
  name?: string
  image?: string
  source_id?: number
}
```

**4. EPG** - `C:\Users\sam\Github\open-tv\src\app\models\epg.ts`
```typescript
{
  epg_id: string
  title: string
  description: string
  start_time: string
  start_timestamp: number
  end_time: string
  has_archive: boolean
  now_playing: boolean
  timeshift_url?: string
}
```

**5. Settings** - `C:\Users\sam\Github\open-tv\src\app\models\settings.ts`
```typescript
{
  recording_path?: string
  use_stream_caching?: boolean
  mpv_params?: string
  default_view?: number
  volume?: number
  refresh_on_start?: boolean
  restream_port?: number
  enable_tray_icon?: boolean
  zoom?: number
  default_sort?: number
  enable_hwdec?: boolean
  always_ask_save?: boolean
  enable_gpu?: boolean
}
```

**6. Filters** - `C:\Users\sam\Github\open-tv\src\app\models\filters.ts`
```typescript
{
  query?: string
  source_ids: number[]
  media_types: MediaType[]
  view_type: ViewMode
  page: number
  group_id?: number
  series_id?: number
  use_keywords: boolean
  sort?: SortType
  season?: number
}
```

### Enums

**7. MediaType** - `C:\Users\sam\Github\open-tv\src\app\models\mediaType.ts`
- livestream = 0
- movie = 1
- serie = 2
- group = 3
- season = 4

**8. SourceType** - `C:\Users\sam\Github\open-tv\src\app\models\sourceType.ts`
- M3U = 0
- M3ULink = 1
- Xtream = 2
- Custom = 3
- CustomImport = 4

**9. ViewMode** - `C:\Users\sam\Github\open-tv\src\app\models\viewMode.ts`
- All = 0
- Favorites = 1
- Categories = 2
- History = 3

**10. SortType** - `C:\Users\sam\Github\open-tv\src\app\models\sortType.ts`
- alphabeticalAscending = 0
- alphabeticalDescending = 1
- provider = 2

**11. NodeType** - `C:\Users\sam\Github\open-tv\src\app\models\nodeType.ts`
- Category = "category"
- Series = "series"
- Season = "season"

### Supporting Models

**12. CustomChannel** - `C:\Users\sam\Github\open-tv\src\app\models\customChannel.ts`
**13. ChannelHeaders** - `C:\Users\sam\Github\open-tv\src\app\models\channelHeaders.ts`
**14. Download** - `C:\Users\sam\Github\open-tv\src\app\models\download.ts`
**15. NetworkInfo** - `C:\Users\sam\Github\open-tv\src\app\models\networkInfo.ts`
**16. EPGNotify** - `C:\Users\sam\Github\open-tv\src\app\models\epgNotify.ts`
**17. IdName** - `C:\Users\sam\Github\open-tv\src\app\models\idName.ts`
**18. Node** - `C:\Users\sam\Github\open-tv\src\app\models\node.ts`
**19. SetNodeDTO** - `C:\Users\sam\Github\open-tv\src\app\models\setNodeDTO.ts`
**20. Stack** - `C:\Users\sam\Github\open-tv\src\app\models\stack.ts`
**21. FocusArea** - `C:\Users\sam\Github\open-tv\src\app\models\focusArea.ts`
**22. CustomChannelExtraData** - Extra data for custom channel editing
**23. EPGList** - Collection of EPG entries

---

## COMPONENTS (20 Total)

### ROOT COMPONENT

#### 1. AppComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\app.component.ts`
- `C:\Users\sam\Github\open-tv\src\app\app.component.html`

**Route:** Root wrapper

**Services Used:**
- DownloadService

**Child Components:**
- RouterOutlet (for route rendering)
- DownloadManagerComponent (conditional)

**Functionality:**
- Disables right-click context menu (except on menu triggers)
- Shows download manager when downloads exist

---

### MAIN PAGE COMPONENTS

#### 2. HomeComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\home\home.component.ts` (606 lines)
- `C:\Users\sam\Github\open-tv\src\app\home\home.component.html` (159 lines)

**Route:** `""`

**Backend API Calls:**
- `invoke("get_settings")` - Line 117 - Fetches app settings
- `invoke("get_sources")` - Line 118 - Fetches all sources
- `invoke("on_start_check_epg")` - Line 153 - Checks EPG on startup
- `invoke("refresh_all")` - Line 187 - Refreshes all sources
- `invoke("search", { filters })` - Line 252 - Searches channels with filters

**Services Used:**
- Router
- MemoryService
- ToastrService
- ErrorService
- NgbModal

**Child Components:**
- KeyboardShortcutsModule
- SortButtonComponent
- ChannelTileComponent (repeated for each channel)

**Data Received:**
- Settings (from backend)
- Source[] (from backend)
- Channel[] (from search API)

**Data Displayed:**
- Channel grid (paginated, 36 per page)
- Search input
- View mode buttons (All/Categories/History/Favorites)
- Media type filters (Livestreams/Movies/Series)
- Breadcrumb navigation for categories/series
- Sort button

**User Interactions:**
- Search with debounce (300ms)
- Keyword search toggle
- View mode switching (Ctrl+A/S/D/R)
- Media type filtering (Ctrl+Q/W/E)
- Arrow key navigation (Left/Right/Up/Down)
- Search focus (Ctrl+F/Space)
- Infinite scroll (loads more at 75% scroll)
- Back navigation (Escape/Backspace)
- Load More button

**State Management:**
- `channels: Channel[]` - Current channel list
- `filters: Filters` - Active filters
- `nodeStack: Stack` - Navigation history
- `focus: number` - Current focus index
- `focusArea: FocusArea` - Current focus area
- `reachedMax: boolean` - Pagination flag
- `loading: boolean` - Loading state

**Keyboard Shortcuts:**
- Ctrl+F: Search
- Ctrl+A: All view
- Ctrl+S: Categories view
- Ctrl+D: History view
- Ctrl+R: Favorites view
- Ctrl+Q: Toggle livestreams
- Ctrl+W: Toggle movies
- Ctrl+E: Toggle series
- Arrow keys: Navigation
- Escape/Backspace: Go back
- Tab/Shift+Tab: Focus navigation
- Enter: Activate focused item

---

#### 3. SettingsComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\settings\settings.component.ts` (195 lines)
- `C:\Users\sam\Github\open-tv\src\app\settings\settings.component.html` (329 lines)

**Route:** `"settings"`

**Backend API Calls:**
- `invoke("get_settings")` - Line 92 - Fetches settings
- `invoke("get_sources")` - Line 108 - Fetches sources
- `invoke("update_settings", { settings })` - Line 157 - Updates settings
- `invoke("refresh_all")` - Line 146 - Refreshes all sources
- `invoke("clear_history")` - Line 187 - Clears watch history

**Services Used:**
- Router
- MemoryService
- NgbModal

**Child Components:**
- SourceTileComponent (for each source)
- ConfirmDeleteModalComponent (modal)

**Data Received:**
- Settings (from backend)
- Source[] (from backend)

**Data Displayed:**
- Recording path
- MPV parameters (textarea with debounce)
- Default view dropdown
- Default sort dropdown
- Volume slider (0-100)
- Re-stream port input
- UI Zoom percentage
- Stream caching toggle
- Hardware acceleration toggle
- GPU optimizations toggle
- Always ask save toggle
- Refresh on start toggle
- Tray icon toggle
- Source list

**User Interactions:**
- Back navigation (arrow button, Escape, Backspace)
- Folder selection dialog
- MPV params input (debounced 500ms)
- Setting toggles (auto-save)
- Add source button
- Refresh all button
- Clear history button
- Delete everything button (nuke)
- Source management (via SourceTileComponent)

**Subscriptions:**
- MPV params input (debounced, auto-saves)
- RefreshSources event

---

#### 4. SetupComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\setup\setup.component.ts` (216 lines)
- `C:\Users\sam\Github\open-tv\src\app\setup\setup.component.html` (125 lines)

**Route:** `"setup"`

**Backend API Calls:**
- `invoke("get_m3u8", { source })` - Line 94 - Parses M3U file
- `invoke("get_m3u8_from_link", { source })` - Line 170 - Fetches M3U from URL
- `invoke("get_xtream", { source })` - Line 200 - Connects to Xtream API
- `invoke("add_custom_source", { name })` - Line 157 - Creates custom source
- `invoke("import", { path, nameOverride })` - Line 147 - Imports custom source

**Services Used:**
- Router (nav)
- ToastrService
- NgbModal
- MemoryService
- ErrorService

**Child Components:**
- ConfirmModalComponent (for Xtream URL validation)
- ConfirmDeleteModalComponent (nuke button)
- LoadingComponent (during setup)

**Data Displayed:**
- Source type selector (M3U File/M3U URL/Xtream/Custom/Custom Import)
- Source name input (required, validated)
- URL input (conditional based on type)
- User-Agent input (optional, M3U URL/Xtream)
- TVG-ID toggle (M3U types)
- Username/Password (Xtream only)
- Submit button (changes based on type)

**User Interactions:**
- Source type switching
- Form submission with validation
- File picker (M3U File, Custom Import)
- URL validation
- Xtream URL path correction prompt
- Back navigation (if adding additional source)
- Nuke button (delete everything)

**Validators:**
- NotEmptyValidator
- SourceNameExistsValidator (async)

---

### CHILD COMPONENTS

#### 5. ChannelTileComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\channel-tile\channel-tile.component.ts` (431 lines)
- `C:\Users\sam\Github\open-tv\src\app\channel-tile\channel-tile.component.html` (109 lines)

**Purpose:** Displays individual channel card with context menu

**Backend API Calls:**
- `invoke("cancel_play", { sourceId, channelId })` - Line 87 - Cancels playback start
- `invoke("get_episodes", { channel })` - Line 104 - Fetches series episodes
- `invoke("play", { channel, record, recordPath })` - Line 133 - Plays channel/records
- `invoke("add_last_watched", { id })` - Line 137 - Updates watch history
- `invoke("get_epg", { channel })` - Line 233 - Fetches EPG data
- `invoke("favorite_channel/unfavorite_channel", { channelId })` - Line 198 - Toggles favorite
- `invoke("share_custom_group", { group, path })` - Line 308 - Exports group
- `invoke("share_custom_channel", { channel, path })` - Line 314 - Exports channel
- `invoke("group_not_empty", { id })` - Line 326 - Checks if group has channels
- `invoke("delete_custom_group", { id, doChannelsUpdate })` - Line 336 - Deletes group
- `invoke("delete_custom_channel", { id })` - Line 371 - Deletes channel

**Services Used:**
- MemoryService
- ToastrService
- ErrorService
- NgbModal
- DownloadService

**Input Data:**
- `@Input() channel?: Channel`
- `@Input() id: number` (tile index)

**Modals Opened:**
- EditChannelModalComponent
- EditGroupModalComponent
- DeleteGroupModalComponent
- EpgModalComponent
- RestreamModalComponent

**Data Displayed:**
- Channel thumbnail/placeholder
- Channel name
- Media type badge (LIVE/MOVIE/SERIES/GROUP/SEASON)
- Archive indicator (if tv_archive)
- Download progress gradient (for downloads)

**User Interactions:**
- Click: Play/navigate (handles series/groups/seasons)
- Right-click/Menu: Context menu
- Context menu options:
  - Favorite/Unfavorite
  - Record (livestreams only)
  - Download (movies only)
  - Cancel download (if downloading)
  - EPG (Xtream livestreams only)
  - Edit (custom sources only)
  - Share (custom sources only)
  - Re-stream (livestreams only)
  - Delete (custom sources only)

**State:**
- `starting: boolean` - Playback starting state
- `downloading: boolean` - Download state
- Download progress tracking via RxJS subscriptions

---

#### 6. SourceTileComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\settings\source-tile\source-tile.component.ts` (184 lines)
- `C:\Users\sam\Github\open-tv\src\app\settings\source-tile\source-tile.component.html`

**Purpose:** Manages individual source in settings

**Backend API Calls:**
- `invoke("refresh_source", { source })` - Line 52 - Refreshes source
- `invoke("delete_source", { id })` - Line 58 - Deletes source
- `invoke("toggle_source", { value, sourceId })` - Line 65 - Enables/disables source
- `invoke("share_custom_source", { source, path })` - Line 113 - Exports source
- `invoke("update_source", { source })` - Line 125 - Updates source details
- `invoke("backup_favs", { id, path })` - Line 159 - Backs up favorites
- `invoke("restore_favs", { id, path })` - Line 178 - Restores favorites

**Services Used:**
- MemoryService
- NgbModal

**Input Data:**
- `@Input() source?: Source`

**Modals Opened:**
- EditChannelModalComponent (add channel)
- EditGroupModalComponent (add group)
- ImportModalComponent

**Data Displayed:**
- Source name
- Source type (M3U/M3ULink/Xtream/Custom/CustomImport)
- Enabled toggle
- Edit mode (conditional)
- Username/password (masked, Xtream only)
- URL
- User-Agent

**User Interactions:**
- Refresh source
- Delete source
- Toggle enabled/disabled
- Add custom channel (custom sources only)
- Add custom group (custom sources only)
- Import channels/groups (custom sources only)
- Share/export source (custom sources only)
- Edit source details
- Browse for M3U file
- Backup favorites
- Restore favorites

---

#### 7. SortButtonComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\home\sort-button\sort-button.component.ts` (36 lines)
- `C:\Users\sam\Github\open-tv\src\app\home\sort-button\sort-button.component.html`

**Purpose:** Displays sort menu button

**Services Used:**
- MemoryService

**Child Components:**
- SortItemComponent (for each sort type)

**User Interactions:**
- Click to open sort menu

---

#### 8. SortItemComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\home\sort-button\sort-item\sort-item.component.ts` (28 lines)
- `C:\Users\sam\Github\open-tv\src\app\home\sort-button\sort-item\sort-item.component.html`

**Purpose:** Individual sort option in menu

**Services Used:**
- MemoryService

**Input Data:**
- `@Input() sortType?: SortType`

**User Interactions:**
- Click to change sort
- Notifies MemoryService.Sort subject

---

#### 9. DownloadManagerComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\download-manager\download-manager.component.ts` (31 lines)
- `C:\Users\sam\Github\open-tv\src\app\download-manager\download-manager.component.html`

**Purpose:** Fixed bottom panel showing active downloads

**Services Used:**
- DownloadService

**Data Displayed:**
- List of active downloads with progress
- Download name
- Progress percentage
- Cancel button per download

**User Interactions:**
- Minimize/maximize panel
- Cancel individual downloads

---

### MODAL COMPONENTS

#### 10. EditChannelModalComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\edit-channel-modal\edit-channel-modal.component.ts` (169 lines)
- `C:\Users\sam\Github\open-tv\src\app\edit-channel-modal\edit-channel-modal.component.html`

**Purpose:** Add/edit custom channel

**Backend API Calls:**
- `invoke("group_auto_complete", { query, sourceId })` - Line 36 - Autocomplete groups
- `invoke("get_custom_channel_extra_data", { id, groupId })` - Line 73 - Gets channel details
- `invoke("edit_custom_channel", { channel })` - Line 134 - Updates channel
- `invoke("channel_exists", { name, url, sourceId })` - Line 149 - Validates uniqueness
- `invoke("add_custom_channel", { channel })` - Line 154 - Creates channel

**Services Used:**
- NgbActiveModal
- MemoryService
- ErrorService

**Input Properties:**
- `editing: boolean` - Add vs edit mode
- `channel: CustomChannel` - Channel data

**Data Displayed:**
- Channel name input
- URL input
- Image URL input
- Group autocomplete
- Media type selector (livestream/movie)
- HTTP headers section:
  - User-Agent
  - Referrer
  - HTTP Origin
  - Ignore SSL toggle
- Channel exists validation message
- Loading state

**User Interactions:**
- Form inputs with validation
- Group autocomplete with debounce
- Duplicate checking (debounced 300ms)
- Save/close

**Validation:**
- Real-time duplicate checking
- Required fields

---

#### 11. EditGroupModalComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\edit-group-modal\edit-group-modal.component.ts` (68 lines)
- `C:\Users\sam\Github\open-tv\src\app\edit-group-modal\edit-group-modal.component.html`

**Purpose:** Add/edit custom group/category

**Backend API Calls:**
- `invoke("edit_custom_group", { group })` - Line 45 - Updates group
- `invoke("add_custom_group", { group })` - Line 58 - Creates group

**Services Used:**
- NgbActiveModal
- ErrorService
- MemoryService

**Input Properties:**
- `editing: boolean` - Add vs edit mode
- `group: Group` - Group data
- `originalName?: string` - For validation

**Data Displayed:**
- Group name input
- Image URL input (optional)

**User Interactions:**
- Form inputs
- Save/close

**Validators:**
- GroupNameExistsValidator (async)

---

#### 12. DeleteGroupModalComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\delete-group-modal\delete-group-modal.component.ts` (63 lines)
- `C:\Users\sam\Github\open-tv\src\app\delete-group-modal\delete-group-modal.component.html`

**Purpose:** Delete group with channel reassignment

**Backend API Calls:**
- `invoke("group_auto_complete", { query, sourceId })` - Line 29 - Autocomplete replacement groups
- `invoke("delete_custom_group", { id, newId, doChannelsUpdate })` - Line 52 - Deletes with reassignment

**Services Used:**
- NgbActiveModal
- ErrorService
- MemoryService

**Input Properties:**
- `group?: Channel` - Group to delete

**Data Displayed:**
- Group name
- Replacement group autocomplete

**User Interactions:**
- Select replacement group (optional)
- Delete confirmation

---

#### 13. EpgModalComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\epg-modal\epg-modal.component.ts` (71 lines)
- `C:\Users\sam\Github\open-tv\src\app\epg-modal\epg-modal.component.html`

**Purpose:** Display EPG schedule for channel

**Backend API Calls:**
- `invoke("get_epg_ids")` - Line 31 - Gets watched EPG IDs

**Services Used:**
- NgbActiveModal
- MemoryService

**Child Components:**
- EpgModalItemComponent (for each EPG entry)

**Input Properties:**
- `name?: string` - Channel name
- `epg: EPG[]` - EPG data array

**Data Displayed:**
- Channel name
- Current date selector
- Filtered EPG list by date
- Previous/next day buttons

**User Interactions:**
- Navigate days (prev/next)
- View EPG items (via EpgModalItemComponent)
- Close modal

**State:**
- `currentDate: Date` - Selected date for filtering
- `filteredEPGs: EPG[]` - EPGs matching selected date

---

#### 14. EpgModalItemComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\epg-modal\epg-modal-item\epg-modal-item.component.ts` (162 lines)
- `C:\Users\sam\Github\open-tv\src\app\epg-modal\epg-modal-item\epg-modal-item.component.html`

**Purpose:** Individual EPG entry with actions

**Backend API Calls:**
- `invoke("add_epg", { epg })` - Line 60 - Adds EPG notification
- `invoke("remove_epg", { epgId })` - Line 67 - Removes EPG notification
- `invoke("play", { channel, record })` - Line 97 - Plays timeshift

**Services Used:**
- MemoryService
- ErrorService
- DownloadService

**Input Properties:**
- `@Input() epg?: EPG`
- `@Input() name?: string` - Channel name
- `channelId?: number`

**Data Displayed:**
- EPG title
- Start/end time
- Description
- Notification status (bell icon)
- Download progress (if downloading)
- Play/download buttons (if has archive)

**User Interactions:**
- Toggle notification (if tray enabled)
- Play timeshift (if has archive)
- Download timeshift (if has archive)
- Cancel download (if downloading)

**State:**
- `playing: boolean` - Playback state
- `progress: number` - Download progress
- Download subscriptions

---

#### 15. ImportModalComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\import-modal\import-modal.component.ts` (43 lines)
- `C:\Users\sam\Github\open-tv\src\app\import-modal\import-modal.component.html`

**Purpose:** Import channels/groups from .otv/.otvg files

**Backend API Calls:**
- `invoke("import", { sourceId, path, nameOverride })` - Line 37 - Imports file

**Services Used:**
- NgbActiveModal
- MemoryService

**Input Properties:**
- `source_id?: number` - Target source ID
- `nameOverride?: string` - Optional name override

**Data Displayed:**
- Name override input (optional)
- Select file button

**User Interactions:**
- File picker (.otv, .otvg extensions)
- Optional name override
- Import action

---

#### 16. RestreamModalComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\restream-modal\restream-modal.component.ts` (108 lines)
- `C:\Users\sam\Github\open-tv\src\app\restream-modal\restream-modal.component.html`

**Purpose:** Re-stream channel to network

**Backend API Calls:**
- `invoke("get_network_info")` - Line 41 - Gets network info (IPs, port)
- `invoke("start_restream", { channel, port })` - Line 56 - Starts re-streaming
- `invoke("stop_restream")` - Line 67 - Stops re-streaming
- `invoke("watch_self", { port })` - Line 76 - Watches re-stream locally
- `invoke("share_restream", { address, channel, path })` - Line 93 - Exports re-stream config

**Services Used:**
- ErrorService
- NgbActiveModal

**Input Properties:**
- `channel?: Channel` - Channel to re-stream

**Data Displayed:**
- Network info (local IPs, WAN IP, port)
- IP selector dropdown
- Stream URL
- Start/stop status
- Loading states

**User Interactions:**
- Select IP address
- Start re-stream
- Stop re-stream
- Watch locally
- Share re-stream config
- Close (disabled when streaming)

**State:**
- `loading: boolean`
- `watching: boolean` - Watching locally
- `started: boolean` - Re-stream active
- `networkInfo?: NetworkInfo`
- `selectedIP?: string`

**Tauri Events Listened:**
- `restream_started` - Notifies when stream starts

---

#### 17. WhatsNewModalComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\whats-new-modal\whats-new-modal.component.ts` (27 lines)
- `C:\Users\sam\Github\open-tv\src\app\whats-new-modal\whats-new-modal.component.html`

**Purpose:** Shows changelog on new version

**Services Used:**
- NgbActiveModal
- MemoryService

**Data Displayed:**
- Version changelog
- Donation link

**User Interactions:**
- Close (updates last seen version)
- Open donate link

---

#### 18. ConfirmDeleteModalComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\confirm-delete-modal\confirm-delete-modal.component.ts` (29 lines)
- `C:\Users\sam\Github\open-tv\src\app\confirm-delete-modal\confirm-delete-modal.component.html`

**Purpose:** Confirm database deletion (nuke)

**Backend API Calls:**
- `invoke("delete_database")` - Line 21 - Deletes entire database

**Services Used:**
- NgbActiveModal
- ErrorService

**User Interactions:**
- Confirm deletion
- Cancel

---

#### 19. ConfirmModalComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\setup\confirm-modal\confirm-modal.component.ts` (15 lines)
- `C:\Users\sam\Github\open-tv\src\app\setup\confirm-modal\confirm-modal.component.html`

**Purpose:** Confirm Xtream URL path correction

**Services Used:**
- NgbActiveModal

**User Interactions:**
- Confirm URL is correct
- Request path correction

---

#### 20. ErrorModalComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\error-modal\error-modal.component.ts` (22 lines)
- `C:\Users\sam\Github\open-tv\src\app\error-modal\error-modal.component.html`

**Purpose:** Display detailed error message

**Services Used:**
- NgbActiveModal
- ToastrService

**Input Properties:**
- `error?: string` - Error message

**Data Displayed:**
- Error message (full text)

**User Interactions:**
- Copy error to clipboard
- Close

---

#### 21. LoadingComponent
**Files:**
- `C:\Users\sam\Github\open-tv\src\app\loading\loading.component.ts` (31 lines)
- `C:\Users\sam\Github\open-tv\src\app\loading\loading.component.html`

**Purpose:** Loading spinner with rotating messages

**Input Properties:**
- `@Input() center: boolean` - Center positioning

**Data Displayed:**
- Loading spinner
- Rotating messages:
  - "Consider donating to Open TV"
  - "Loading your channels..."

**Behavior:**
- Cycles messages every 3.5 seconds

---

## COMPLETE BACKEND API INVENTORY (64 API Calls)

### Channel Management APIs (6)

1. **search** - Search/filter channels
   - File: `home.component.ts:252`
   - Params: `{ filters: Filters }`
   - Returns: `Channel[]`
   - Used by: HomeComponent

2. **play** - Play/record channel
   - Files: `channel-tile.component.ts:133`, `epg-modal-item.component.ts:97`
   - Params: `{ channel, record, recordPath? }`
   - Used by: ChannelTileComponent, EpgModalItemComponent

3. **cancel_play** - Cancel playback start
   - File: `channel-tile.component.ts:87`
   - Params: `{ sourceId, channelId }`
   - Used by: ChannelTileComponent

4. **add_last_watched** - Update watch history
   - File: `channel-tile.component.ts:137`
   - Params: `{ id }`
   - Used by: ChannelTileComponent

5. **favorite_channel** - Add to favorites
   - File: `channel-tile.component.ts:198`
   - Params: `{ channelId }`
   - Used by: ChannelTileComponent

6. **unfavorite_channel** - Remove from favorites
   - File: `channel-tile.component.ts:198`
   - Params: `{ channelId }`
   - Used by: ChannelTileComponent

---

### Custom Channel APIs (6)

7. **add_custom_channel** - Create custom channel
   - File: `edit-channel-modal.component.ts:154`
   - Params: `{ channel: CustomChannel }`
   - Used by: EditChannelModalComponent

8. **edit_custom_channel** - Update custom channel
   - File: `edit-channel-modal.component.ts:134`
   - Params: `{ channel: CustomChannel }`
   - Used by: EditChannelModalComponent

9. **delete_custom_channel** - Delete custom channel
   - File: `channel-tile.component.ts:371`
   - Params: `{ id }`
   - Used by: ChannelTileComponent

10. **get_custom_channel_extra_data** - Get channel details
    - File: `edit-channel-modal.component.ts:73`
    - Params: `{ id, groupId }`
    - Returns: `CustomChannelExtraData`
    - Used by: EditChannelModalComponent

11. **channel_exists** - Validate channel uniqueness
    - File: `edit-channel-modal.component.ts:149`
    - Params: `{ name, url, sourceId }`
    - Returns: `boolean`
    - Used by: EditChannelModalComponent

12. **share_custom_channel** - Export channel
    - File: `channel-tile.component.ts:314`
    - Params: `{ channel, path }`
    - Used by: ChannelTileComponent

---

### Custom Group APIs (7)

13. **add_custom_group** - Create custom group
    - File: `edit-group-modal.component.ts:58`
    - Params: `{ group: Group }`
    - Used by: EditGroupModalComponent

14. **edit_custom_group** - Update custom group
    - File: `edit-group-modal.component.ts:45`
    - Params: `{ group: Group }`
    - Used by: EditGroupModalComponent

15. **delete_custom_group** - Delete custom group
    - Files: `channel-tile.component.ts:336`, `delete-group-modal.component.ts:52`
    - Params: `{ id, newId?, doChannelsUpdate }`
    - Used by: ChannelTileComponent, DeleteGroupModalComponent

16. **group_not_empty** - Check if group has channels
    - File: `channel-tile.component.ts:326`
    - Params: `{ id }`
    - Returns: `boolean`
    - Used by: ChannelTileComponent

17. **group_auto_complete** - Autocomplete groups
    - Files: `edit-channel-modal.component.ts:36`, `delete-group-modal.component.ts:29`
    - Params: `{ query, sourceId }`
    - Returns: `IdName[]`
    - Used by: EditChannelModalComponent, DeleteGroupModalComponent

18. **group_exists** - Validate group name
    - File: `edit-group-modal/validators/group-name-exists.directive.ts:32`
    - Params: `{ name, sourceId }`
    - Returns: `boolean`
    - Used by: GroupNameExistsValidator

19. **share_custom_group** - Export group
    - File: `channel-tile.component.ts:308`
    - Params: `{ group, path }`
    - Used by: ChannelTileComponent

---

### Source Management APIs (12)

20. **get_sources** - Get all sources
    - Files: `home.component.ts:118`, `settings.component.ts:108`
    - Returns: `Source[]`
    - Used by: HomeComponent, SettingsComponent

21. **get_m3u8** - Parse M3U file
    - File: `setup.component.ts:94`
    - Params: `{ source: Source }`
    - Used by: SetupComponent

22. **get_m3u8_from_link** - Fetch M3U from URL
    - File: `setup.component.ts:170`
    - Params: `{ source: Source }`
    - Used by: SetupComponent

23. **get_xtream** - Connect to Xtream
    - File: `setup.component.ts:200`
    - Params: `{ source: Source }`
    - Used by: SetupComponent

24. **add_custom_source** - Create custom source
    - File: `setup.component.ts:157`
    - Params: `{ name }`
    - Used by: SetupComponent

25. **refresh_source** - Refresh single source
    - File: `source-tile.component.ts:52`
    - Params: `{ source: Source }`
    - Used by: SourceTileComponent

26. **refresh_all** - Refresh all sources
    - Files: `home.component.ts:187`, `settings.component.ts:146`
    - Used by: HomeComponent, SettingsComponent

27. **delete_source** - Delete source
    - File: `source-tile.component.ts:58`
    - Params: `{ id }`
    - Used by: SourceTileComponent

28. **toggle_source** - Enable/disable source
    - File: `source-tile.component.ts:65`
    - Params: `{ value, sourceId }`
    - Used by: SourceTileComponent

29. **update_source** - Update source details
    - File: `source-tile.component.ts:125`
    - Params: `{ source: Source }`
    - Used by: SourceTileComponent

30. **share_custom_source** - Export custom source
    - File: `source-tile.component.ts:113`
    - Params: `{ source, path }`
    - Used by: SourceTileComponent

31. **source_name_exists** - Validate source name
    - File: `setup/validators/source-name-exists-validator.directive.ts:27`
    - Params: `{ name }`
    - Returns: `boolean`
    - Used by: SourceNameExistsValidator

---

### Series/Episodes APIs (1)

32. **get_episodes** - Fetch series episodes
    - File: `channel-tile.component.ts:104`
    - Params: `{ channel: Channel }`
    - Used by: ChannelTileComponent

---

### EPG APIs (5)

33. **get_epg** - Get EPG schedule
    - File: `channel-tile.component.ts:233`
    - Params: `{ channel: Channel }`
    - Returns: `EPG[]`
    - Used by: ChannelTileComponent

34. **get_epg_ids** - Get watched EPG IDs
    - Files: `memory.service.ts:70`, `epg-modal.component.ts:31`
    - Returns: `string[]`
    - Used by: MemoryService, EpgModalComponent

35. **add_epg** - Add EPG notification
    - File: `epg-modal-item.component.ts:60`
    - Params: `{ epg: EPGNotify }`
    - Used by: EpgModalItemComponent

36. **remove_epg** - Remove EPG notification
    - File: `epg-modal-item.component.ts:67`
    - Params: `{ epgId }`
    - Used by: EpgModalItemComponent

37. **on_start_check_epg** - Check EPG on startup
    - File: `home.component.ts:153`
    - Used by: HomeComponent

---

### Settings APIs (2)

38. **get_settings** - Get app settings
    - Files: `home.component.ts:117`, `settings.component.ts:92`
    - Returns: `Settings`
    - Used by: HomeComponent, SettingsComponent

39. **update_settings** - Update app settings
    - File: `settings.component.ts:157`
    - Params: `{ settings: Settings }`
    - Used by: SettingsComponent

---

### Re-streaming APIs (5)

40. **get_network_info** - Get network info
    - File: `restream-modal.component.ts:41`
    - Returns: `NetworkInfo`
    - Used by: RestreamModalComponent

41. **start_restream** - Start re-streaming
    - File: `restream-modal.component.ts:56`
    - Params: `{ channel, port }`
    - Used by: RestreamModalComponent

42. **stop_restream** - Stop re-streaming
    - File: `restream-modal.component.ts:67`
    - Used by: RestreamModalComponent

43. **watch_self** - Watch re-stream locally
    - File: `restream-modal.component.ts:76`
    - Params: `{ port }`
    - Used by: RestreamModalComponent

44. **share_restream** - Export re-stream config
    - File: `restream-modal.component.ts:93`
    - Params: `{ address, channel, path }`
    - Used by: RestreamModalComponent

---

### Download APIs (2)

45. **download** - Download file
    - File: `download.service.ts:54`
    - Params: `{ downloadId, url, name, path }`
    - Used by: DownloadService

46. **abort_download** - Cancel download
    - File: `download.service.ts:40`
    - Params: `{ downloadId }`
    - Used by: DownloadService

---

### Import/Export APIs (3)

47. **import** - Import channels/groups/source
    - Files: `setup.component.ts:147`, `import-modal.component.ts:37`
    - Params: `{ sourceId?, path, nameOverride? }`
    - Used by: SetupComponent, ImportModalComponent

48. **backup_favs** - Backup favorites
    - File: `source-tile.component.ts:159`
    - Params: `{ id, path }`
    - Used by: SourceTileComponent

49. **restore_favs** - Restore favorites
    - File: `source-tile.component.ts:178`
    - Params: `{ id, path }`
    - Used by: SourceTileComponent

---

### History APIs (1)

50. **clear_history** - Clear watch history
    - File: `settings.component.ts:187`
    - Used by: SettingsComponent

---

### Database APIs (1)

51. **delete_database** - Delete entire database (nuke)
    - File: `confirm-delete-modal.component.ts:21`
    - Used by: ConfirmDeleteModalComponent

---

### System APIs (1)

52. **is_container** - Check if running in container
    - File: `memory.service.ts:24`
    - Returns: `boolean`
    - Used by: MemoryService

---

## COMPONENT HIERARCHY

```
AppComponent
├── RouterOutlet
│   ├── HomeComponent (route: "")
│   │   ├── KeyboardShortcutsModule
│   │   ├── SortButtonComponent
│   │   │   └── SortItemComponent (multiple)
│   │   └── ChannelTileComponent (multiple, paginated)
│   │       └── MatMenu (context menu)
│   │
│   ├── SettingsComponent (route: "settings")
│   │   └── SourceTileComponent (multiple)
│   │
│   └── SetupComponent (route: "setup")
│       └── LoadingComponent (conditional)
│
└── DownloadManagerComponent (conditional)

Modals (opened by various components):
├── EditChannelModalComponent
├── EditGroupModalComponent
├── DeleteGroupModalComponent
├── EpgModalComponent
│   └── EpgModalItemComponent (multiple)
├── ImportModalComponent
├── RestreamModalComponent
├── WhatsNewModalComponent
├── ConfirmDeleteModalComponent
├── ConfirmModalComponent
└── ErrorModalComponent
```

---

## DATA FLOW SUMMARY

### Backend → Frontend Flow

1. **Settings Flow**
   ```
   Backend API → HomeComponent/SettingsComponent
   └─> Displays settings UI
   └─> Updates MemoryService state
   ```

2. **Sources Flow**
   ```
   Backend API → HomeComponent/SettingsComponent
   └─> MemoryService.Sources
   └─> SourceTileComponent (multiple instances)
   ```

3. **Channels Flow**
   ```
   Backend search API → HomeComponent
   └─> channels: Channel[]
   └─> ChannelTileComponent (paginated)
   ```

4. **EPG Flow**
   ```
   Backend get_epg API → ChannelTileComponent
   └─> EpgModalComponent
   └─> EpgModalItemComponent (multiple)
   ```

5. **Download Progress Flow**
   ```
   Backend Tauri Events → DownloadService
   └─> RxJS Subjects (progress$, completed$)
   └─> ChannelTileComponent
   └─> EpgModalItemComponent
   └─> DownloadManagerComponent
   ```

6. **Network Info Flow**
   ```
   Backend get_network_info API → RestreamModalComponent
   └─> Display IPs, port, stream URL
   ```

---

### Frontend → Backend Flow

1. **Search/Filter Flow**
   ```
   User input → HomeComponent
   └─> Debounced 300ms
   └─> filters: Filters object
   └─> Backend search API
   ```

2. **Source Setup Flow**
   ```
   User form → SetupComponent
   └─> Source object
   └─> Backend (get_m3u8/get_m3u8_from_link/get_xtream/add_custom_source)
   ```

3. **Settings Update Flow**
   ```
   User toggles/inputs → SettingsComponent
   └─> settings: Settings object
   └─> Backend update_settings API
   └─> Auto-saved (some debounced)
   ```

4. **Channel CRUD Flow**
   ```
   User action → EditChannelModalComponent
   └─> CustomChannel object
   └─> Backend (add_custom_channel/edit_custom_channel)
   ```

5. **Playback Flow**
   ```
   User click → ChannelTileComponent
   └─> Channel object
   └─> Backend play API
   └─> MPV player starts
   ```

6. **Download Flow**
   ```
   User click → ChannelTileComponent/EpgModalItemComponent
   └─> DownloadService
   └─> Backend download API
   └─> Progress events
   ```

---

### State Management Flow (MemoryService)

**Navigation State:**
```
User action → Component
└─> MemoryService.SetNode.next()
└─> HomeComponent subscribes
└─> Updates nodeStack, filters
```

**Focus State:**
```
User keyboard → HomeComponent
└─> MemoryService.SetFocus.next()
└─> Updates focus index
```

**Sort State:**
```
User click → SortItemComponent
└─> MemoryService.Sort.next()
└─> HomeComponent subscribes
└─> Triggers new search
```

**Refresh Triggers:**
```
User action → Component
└─> MemoryService.Refresh.next() / RefreshSources.next()
└─> Subscribed components trigger refresh
```

---

## KEY FEATURES

### 1. Search & Filtering System
**Location:** HomeComponent

**Capabilities:**
- Real-time search with 300ms debounce
- Keyword search mode toggle (exact vs fuzzy)
- 4 View modes: All, Categories, History, Favorites
- 3 Media type filters: Livestreams, Movies, Series
- 3 Sort types: Alphabetical Asc/Desc, Provider
- Pagination: 36 items per page
- Infinite scroll at 75% scroll threshold

**Implementation:**
- Filters object sent to backend search API
- Results cached in channels array
- Load more button for manual pagination

---

### 2. Keyboard Navigation System
**Location:** HomeComponent

**Full Shortcut List:**
- **Ctrl+F**: Focus search
- **Ctrl+A**: All view mode
- **Ctrl+S**: Categories view mode
- **Ctrl+D**: History view mode
- **Ctrl+R**: Favorites view mode
- **Ctrl+Q**: Toggle livestreams filter
- **Ctrl+W**: Toggle movies filter
- **Ctrl+E**: Toggle series filter
- **Arrow Left/Right**: Navigate tiles horizontally
- **Arrow Up/Down**: Navigate tiles vertically
- **Escape/Backspace**: Go back in navigation
- **Tab/Shift+Tab**: Change focus area (search/sort/tiles)
- **Enter**: Activate focused item
- **Space**: Focus search

**Focus Areas:**
- Search input
- Sort button
- Channel tiles grid

---

### 3. Channel Operations
**Location:** ChannelTileComponent

**Context Menu Actions:**

**For Livestreams:**
- Play
- Record
- Add/Remove Favorite
- EPG (Xtream only)
- Re-stream
- Edit (custom only)
- Share (custom only)
- Delete (custom only)

**For Movies:**
- Play
- Download
- Add/Remove Favorite
- Edit (custom only)
- Share (custom only)
- Delete (custom only)

**For Series:**
- Navigate to episodes

**For Groups:**
- Navigate to channels
- Edit (custom only)
- Share (custom only)
- Delete (custom only)

---

### 4. Source Management
**Location:** SetupComponent, SettingsComponent, SourceTileComponent

**Source Types:**
1. **M3U File**: Local M3U8 file
2. **M3U URL**: Remote M3U8 link
3. **Xtream**: Xtream Codes API
4. **Custom**: User-created source
5. **Custom Import**: Import from .otv file

**Operations:**
- Add new source
- Enable/disable source
- Refresh individual source
- Refresh all sources
- Delete source
- Edit source details
- Export source
- Import channels/groups
- Backup/restore favorites

---

### 5. Download Management
**Location:** DownloadService, DownloadManagerComponent

**Features:**
- Multiple simultaneous downloads
- Real-time progress tracking
- Visual progress indicators on tiles
- Cancel capability
- Minimize/maximize download panel
- Event-driven updates via Tauri events

**Progress Display:**
- ChannelTileComponent: Gradient overlay
- EpgModalItemComponent: Progress bar
- DownloadManagerComponent: List with percentages

---

### 6. EPG System
**Location:** EpgModalComponent, EpgModalItemComponent

**Features:**
- 7-day EPG schedule
- Day navigation
- EPG notifications (tray icon)
- Catchup/timeshift playback
- Catchup downloads
- Archive indicators

**Operations:**
- View schedule
- Set notifications
- Play timeshift
- Download timeshift
- Filter by date

---

### 7. Re-streaming System
**Location:** RestreamModalComponent

**Features:**
- Network info display (local IPs, WAN IP)
- Configurable re-stream port
- Start/stop streaming
- Watch locally
- Export re-stream config
- Real-time status updates via Tauri events

**Use Case:** Share IPTV stream to network devices

---

### 8. Import/Export System
**Locations:** Various components

**Export Capabilities:**
- Custom channels (.otv files)
- Custom groups (.otvg files)
- Custom sources
- Re-stream configs
- Favorites backup

**Import Capabilities:**
- Custom channels
- Custom groups
- Custom sources
- Favorites restore

---

### 9. Error Handling System
**Location:** ErrorService, ErrorModalComponent

**Features:**
- Toast notifications for quick errors
- Click to view full error
- Error modal with full text
- Copy error to clipboard
- Centralized error handling

**Error Types:**
- API errors
- Validation errors
- Network errors
- File operation errors

---

### 10. Settings System
**Location:** SettingsComponent

**Settings Categories:**

**Playback:**
- Recording path
- MPV parameters
- Volume (0-100)
- Stream caching toggle
- Hardware acceleration toggle
- GPU optimizations toggle

**UI:**
- Default view mode
- Default sort type
- UI Zoom (50-150%)
- Tray icon toggle

**Network:**
- Re-stream port

**Data:**
- Refresh on start toggle
- Always ask save location toggle

**Dangerous:**
- Clear history
- Delete everything (nuke database)

---

## TECHNICAL NOTES

### Tauri IPC Pattern
All backend calls use: `invoke(command, params)`

### RxJS Usage
- Subjects for event-driven state updates
- BehaviorSubjects for state with initial values
- Subscriptions properly cleaned up in ngOnDestroy

### Debouncing
- Search input: 300ms
- MPV params: 500ms
- Channel exists validation: 300ms

### Pagination
- Page size: 36 items
- Infinite scroll trigger: 75% scroll position
- Load more button for manual loading

### Validation
- Async validators for uniqueness checks
- Real-time validation with debouncing
- Form validation with reactive forms

### Modal System
- NgBootstrap modals
- Component-based modals
- Input properties for data passing
- Active modal reference management

### Focus Management
- Focus areas: search, sort, tiles
- Tab navigation between areas
- Arrow key navigation within tiles
- Visual focus indicators

---

## FILE EXTENSIONS

**Custom File Types:**
- `.otv` - Custom channel export
- `.otvg` - Custom group export
- `.m3u` / `.m3u8` - M3U playlist files

---

## FUTURE FRONTEND REWRITE CONSIDERATIONS

### Current Architecture
- Angular 18.2.14
- Standalone components
- NgBootstrap for modals
- Toastr for notifications
- Angular Material (context menus)
- Keyboard shortcuts library

### Key Architectural Decisions Needed

1. **State Management**
   - Current: MemoryService with RxJS
   - Options: NgRx, Akita, plain services

2. **UI Framework**
   - Current: NgBootstrap + Angular Material
   - Options: Full Material, Spartan, TailwindUI

3. **Form Management**
   - Current: Reactive Forms with async validators
   - Keep or replace?

4. **Keyboard Navigation**
   - Current: Custom implementation + library
   - Critical feature to preserve

5. **Modal System**
   - Current: NgBootstrap modals
   - Options: Native overlay, custom solution

6. **IPC Layer**
   - Current: Direct Tauri invoke calls
   - Consider: Service abstraction layer

### Critical Features to Preserve
1. Keyboard navigation with focus management
2. Real-time search with debouncing
3. Download progress tracking
4. EPG system with notifications
5. Context menu system
6. Stack-based navigation
7. Pagination with infinite scroll

---

## API CALL FREQUENCY ANALYSIS

**High Frequency:**
- `search` - Every filter change, search input, navigation
- `play` - Every channel play
- `add_last_watched` - Every channel play

**Medium Frequency:**
- `get_settings` - On app start, settings page load
- `get_sources` - On app start, settings page load
- `update_settings` - On setting change
- `get_epg` - On EPG modal open
- `favorite_channel/unfavorite_channel` - On favorite toggle

**Low Frequency:**
- Source CRUD operations
- Channel/Group CRUD operations
- Download operations
- Import/Export operations
- Re-streaming operations

**One-time:**
- `is_container` - On app start
- `on_start_check_epg` - On app start
- `delete_database` - Manual nuke operation

---

This document provides a complete inventory of every frontend component, service, model, API call, and feature in the Open TV Angular application. Use this as the definitive reference for rebuilding or refactoring the frontend.
