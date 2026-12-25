import { Component, Input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

export interface HobbyStory {
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  layout: 'cooking' | 'art' | 'dance' | 'travel';
}

@Component({
  selector: 'app-hobby-tile',
  standalone: true,
  imports: [NgOptimizedImage],
  template: `
    <article [class]="'hobby-tile hobby-tile--' + hobby.layout" role="listitem">
      <img
        class="hobby-tile__image"
        [ngSrc]="hobby.image"
        fill
        [alt]="hobby.alt"
      />
      <div class="hobby-tile__caption">
        <p class="hobby-tile__category"><span>{{ hobby.number }}</span>{{ hobby.category }}</p>
        <h3>{{ hobby.title }}</h3>
        <p class="hobby-tile__description">{{ hobby.description }}</p>
      </div>
    </article>
  `,
  styleUrl: './hobby-tile.scss',
})
export class HobbyTileComponent {
  @Input({ required: true }) hobby!: HobbyStory;
}
