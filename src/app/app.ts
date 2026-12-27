import { Component } from '@angular/core';
import { AboutComponent } from './features/about/about';
import { ExperienceComponent } from './features/experience/experience';
import { ProjectsComponent } from './features/projects/projects';
import { ContactComponent } from './features/contact/contact';
import { SkillsComponent } from './features/skills/skills';
import { InterestsComponent } from './features/interests/interests';
import { HeroComponent } from './features/home/hero/hero';
import { BeyondCodeComponent } from './features/beyond-code/beyond-code';
import { SwitchQuestComponent } from './features/projects/switch-quest/switch-quest';

@Component({
  imports: [HeroComponent, AboutComponent, ExperienceComponent, ProjectsComponent, SkillsComponent, InterestsComponent, BeyondCodeComponent, ContactComponent, SwitchQuestComponent],
  selector: 'app-root',
  template: `@if (isSwitchQuestPage) {
    <app-switch-quest />
  } @else {
    <app-hero /><app-about /><app-experience /><app-projects /><app-skills /><app-interests /><app-beyond-code /><app-contact />
  }`,
})
export class App {
  protected readonly isSwitchQuestPage = window.location.pathname.replace(/\/$/, '') === '/projects/switch-quest';
}
