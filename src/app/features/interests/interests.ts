import { Component } from '@angular/core';
import { interests } from '../../data/interests.data';

@Component({ selector: 'app-interests', standalone: true, templateUrl: './interests.html', styleUrl: './interests.scss' })
export class InterestsComponent {
  protected readonly interests = interests;
}
