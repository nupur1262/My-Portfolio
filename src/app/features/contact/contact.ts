import { Component } from '@angular/core';
import { profile } from '../../data/profile.data';

@Component({ selector: 'app-contact', standalone: true, templateUrl: './contact.html', styleUrl: './contact.scss' })
export class ContactComponent {
  protected readonly profile = profile;
}
