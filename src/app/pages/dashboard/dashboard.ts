import { Component } from '@angular/core';
import { Sidebar } from '../../components/common-components/sidebar/sidebar';
import { Navbar } from '../../components/common-components/navbar/navbar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [Sidebar, Navbar, RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
