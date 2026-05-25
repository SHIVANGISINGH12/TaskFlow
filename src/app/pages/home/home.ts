import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { PageHeader } from '../../components/pages-components/page-header/page-header';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [PageHeader, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
