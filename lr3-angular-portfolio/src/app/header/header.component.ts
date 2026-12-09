import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  standalone: false,
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  readonly navLinks = [
    { href: '#home', label: 'Home', active: true },
    { href: '#projects', label: 'Projects', active: false },
    { href: '#about', label: 'About', active: false },
    { href: '#contact', label: 'Contact', active: false },
  ];
}
