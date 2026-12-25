import { Component } from '@angular/core';
import { projects } from '../../data/projects.data';

@Component({ selector: 'app-projects', standalone: true, templateUrl: './projects.html', styleUrl: './projects.scss' })
export class ProjectsComponent {
  protected readonly projects = projects;
}
