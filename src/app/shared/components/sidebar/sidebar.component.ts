import { Component, OnInit, Output, EventEmitter, HostListener, Inject, PLATFORM_ID, Input } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit {
  activeMenuItem: string = '';
  isMobileView: boolean = false;
  @Input() isOpen: boolean = true;
  @Output() sidebarToggled = new EventEmitter<boolean>();

  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.checkScreenSize();
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    if (isPlatformBrowser(this.platformId)) {
      this.checkScreenSize();
    }
  }

  checkScreenSize() {
    if (isPlatformBrowser(this.platformId)) {
      this.isMobileView = window.innerWidth < 1025;
    }
  }

  ngOnInit(): void {
    // Track active route to highlight the correct menu item
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const url = event.urlAfterRedirects;
        if (url.includes('/home')) {
          if (url.includes('/setup')) {
            this.activeMenuItem = 'vpn';
          } else if (url.includes('/login')) {
            this.activeMenuItem = 'chat';
          } else if (url.includes('/detection')) {
            this.activeMenuItem = 'wallet';
          } else {
            this.activeMenuItem = 'home';
          }
        }
      });

    // Set initial active menu item based on current URL
    const currentUrl = this.router.url;
    if (currentUrl.includes('/setup')) {
      this.activeMenuItem = 'vpn';
    } else if (currentUrl.includes('/login')) {
      this.activeMenuItem = 'chat';
    } else if (currentUrl.includes('/detection')) {
      this.activeMenuItem = 'wallet';
    } else {
      this.activeMenuItem = 'home';
    }
  }

  navigateTo(route: string, menuItem: string): void {
    this.activeMenuItem = menuItem;
    this.router.navigate([route]);
    
    // Close sidebar on mobile when menu item is clicked
    if (this.isMobileView) {
      this.toggleSidebar();
    }
  }

  toggleSidebar(): void {
    this.sidebarToggled.emit();
  }
}
