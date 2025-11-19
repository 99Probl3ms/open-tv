import { useState } from 'react';
import type { Channel } from '@/types';
import { MediaType } from '@/types';
import { Play, Heart, Tv, Film, Clapperboard, MoreVertical } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChannelTileProps {
  channel: Channel;
}

export function ChannelTile({ channel }: ChannelTileProps) {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const getMediaTypeIcon = () => {
    switch (channel.media_type) {
      case MediaType.livestream:
        return <Tv className="w-4 h-4" />;
      case MediaType.movie:
        return <Film className="w-4 h-4" />;
      case MediaType.serie:
        return <Clapperboard className="w-4 h-4" />;
      default:
        return <Play className="w-4 h-4" />;
    }
  };

  const handlePlay = () => {
    // TODO: Implement play functionality
    console.log('Playing channel:', channel.name);
  };

  return (
    <div
      className="neo-card group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handlePlay}
    >
      {/* Channel Image */}
      <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-3">
        {channel.image && !imageError ? (
          <img
            src={channel.image}
            alt={channel.name || 'Channel'}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <div className="text-muted-foreground">
              {getMediaTypeIcon()}
            </div>
          </div>
        )}

        {/* Overlay on hover */}
        <div
          className={cn(
            'absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-center justify-center transition-opacity duration-200',
            isHovered ? 'opacity-100' : 'opacity-0'
          )}
        >
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
            <Play className="w-6 h-6 text-primary-foreground ml-1" fill="currentColor" />
          </div>
        </div>

        {/* Favorite indicator */}
        {channel.favorite && (
          <div className="absolute top-2 right-2 p-1.5 rounded-full bg-destructive backdrop-blur-sm shadow-md">
            <Heart className="w-4 h-4 text-white" fill="currentColor" />
          </div>
        )}

        {/* Media type badge */}
        <div className="absolute bottom-2 left-2 px-2 py-1 rounded-md bg-black/80 backdrop-blur-sm flex items-center gap-1.5 text-xs">
          {getMediaTypeIcon()}
          <span className="font-medium">
            {channel.media_type === MediaType.livestream
              ? 'Live'
              : channel.media_type === MediaType.movie
              ? 'Movie'
              : 'Series'}
          </span>
        </div>
      </div>

      {/* Channel Info */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-medium line-clamp-2 flex-1">
          {channel.name || 'Unnamed Channel'}
        </h3>
        <button
          className="p-1 hover:bg-muted rounded transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            // TODO: Show context menu
          }}
        >
          <MoreVertical className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* EPG Info */}
      {channel.current_epg && (
        <div className="mt-1.5 text-xs text-muted-foreground line-clamp-1">
          {channel.current_epg.title}
        </div>
      )}
    </div>
  );
}
