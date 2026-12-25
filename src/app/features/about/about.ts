import { Component } from '@angular/core';
import { aboutContent } from '../../data/about.data';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent {
  protected readonly about = aboutContent;
}
