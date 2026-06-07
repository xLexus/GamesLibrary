import { inject, Injectable } from '@angular/core';
import { IconInterface } from '../interfaces/icon-interface';
import { DomSanitizer } from '@angular/platform-browser';
import { MatIconRegistry } from '@angular/material/icon';

@Injectable({
  providedIn: 'root'
})
export class IconService {
  private listIcons: IconInterface[] = [
    { name: 'logo', path: '../../assets/icons/logo.svg' },
    { name: 'client', path: '../../assets/icons/client.svg' },
    { name: 'invoice', path: '../../assets/icons/invoice.svg' },
    { name: 'posts', path: '../../assets/icons/client.svg' },
    { name: 'game', path: '../../assets/icons/game.svg' },
    { name: 'user', path: '../../assets/icons/user.svg' },
  ]
  matIconRegistry = inject(MatIconRegistry)
  domSanitizer = inject(DomSanitizer)
  constructor() {
    this.registryIcons()
  }
  registryIcons() {
    this.listIcons.forEach((icon) => {
      this.matIconRegistry.addSvgIcon(
        icon.name,
        this.domSanitizer.bypassSecurityTrustResourceUrl(icon.path)
      );
    });
  }

}
