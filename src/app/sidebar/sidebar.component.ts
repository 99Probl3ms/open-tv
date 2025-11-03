import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ViewMode } from '../models/viewMode';
import { MediaType } from '../models/mediaType';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgClass, NgIf, FormsModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0, height: 0 }),
        animate('200ms', style({ opacity: 1, height: '*' })),
      ]),
      transition(':leave', [
        animate('200ms', style({ opacity: 0, height: 0 })),
      ]),
    ]),
  ],
})
export class SidebarComponent {
  @Input() currentViewMode?: ViewMode;
  @Input() chkLiveStream = true;
  @Input() chkMovie = true;
  @Input() chkSerie = true;
  @Input() filtersVisible = false;
  @Input() anyXtream = false;
  @Input() isVisible = true;

  @Output() viewModeChange = new EventEmitter<ViewMode>();
  @Output() settingsClick = new EventEmitter<void>();
  @Output() mediaTypeChange = new EventEmitter<MediaType>();
  @Output() chkLiveStreamChange = new EventEmitter<boolean>();
  @Output() chkMovieChange = new EventEmitter<boolean>();
  @Output() chkSerieChange = new EventEmitter<boolean>();
  @Output() toggleSidebar = new EventEmitter<void>();

  readonly viewModeEnum = ViewMode;
  readonly mediaTypeEnum = MediaType;

  switchMode(viewMode: ViewMode) {
    this.viewModeChange.emit(viewMode);
  }

  openSettings() {
    this.settingsClick.emit();
  }

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  updateMediaType(mediaType: MediaType, checked: boolean) {
    this.mediaTypeChange.emit(mediaType);

    if (mediaType === MediaType.livestream) {
      this.chkLiveStreamChange.emit(checked);
    } else if (mediaType === MediaType.movie) {
      this.chkMovieChange.emit(checked);
    } else if (mediaType === MediaType.serie) {
      this.chkSerieChange.emit(checked);
    }
  }
}
