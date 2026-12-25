import { Component } from '@angular/core';
import { profile } from '../../../data/profile.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {
  protected readonly profile = profile;
}
