import { Component } from '@angular/core';
import { experience } from '../../data/experience.data';

@Component({ selector: 'app-experience', standalone: true, templateUrl: './experience.html', styleUrl: './experience.scss' })
export class ExperienceComponent {
  protected readonly roles = experience;
}
