import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  networks = [
    { name: 'Ethereum', selected: true },
    { name: 'Polygon', selected: false },
    { name: 'Ethereum', selected: false },
    { name: 'BSC', selected: false },
    { name: 'about', selected: false }
  ];

  selectNetwork(index: number): void {
    this.networks.forEach((network, i) => {
      network.selected = i === index;
    });
  }
}
