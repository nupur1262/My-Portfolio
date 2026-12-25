import { Component } from '@angular/core';
import { skillGroups } from '../../data/skills.data';

@Component({ selector: 'app-skills', standalone: true, templateUrl: './skills.html', styleUrl: './skills.scss' })
export class SkillsComponent {
  protected readonly groups = skillGroups;
}
