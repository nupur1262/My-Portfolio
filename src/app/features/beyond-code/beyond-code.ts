import { Component } from '@angular/core';
import { HobbyStory, HobbyTileComponent } from './hobby-tile';

@Component({
  selector: 'app-beyond-code',
  standalone: true,
  imports: [HobbyTileComponent],
  templateUrl: './beyond-code.html',
  styleUrl: './beyond-code.scss',
})
export class BeyondCodeComponent {
  protected readonly hobbies: HobbyStory[] = [
    {
      number: '01',
      category: 'In the kitchen',
      title: 'A little more flavour.',
      description: 'I like trying new combinations and finding the little twist that makes a dish feel like mine.',
      image: '/images/food.HEIC',
      alt: 'A dish prepared by Nupur.',
      layout: 'cooking',
    },
    {
      number: '02',
      category: 'On the page',
      title: 'Making room to make.',
      description: 'A sketchbook, a few colors, and something to create just for the joy of it.',
      image: '/images/beyond-art-user.HEIC',
      alt: 'A blue and black dotted painting made by Nupur.',
      layout: 'art',
    },
    {
      number: '03',
      category: 'In motion',
      title: 'When the music comes on.',
      description: 'Dancing is one of my favorite ways to reset, unwind, and express myself.',
      image: '/images/beyond-dance-user.png',
      alt: 'A dancer raising one hand in warm amber stage light.',
      layout: 'dance',
    },
    {
      number: '04',
      category: 'Out there',
      title: 'A little further along.',
      description: 'I love finding new places, especially in the mountains, and bringing home the memories.',
      image: '/images/beyond-travel-user.jpg',
      alt: 'Sunset over water framed by dark limestone cliffs, with small boats on the horizon.',
      layout: 'travel',
    },
  ];
}
