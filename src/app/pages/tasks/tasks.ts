import { Component } from '@angular/core';
import { PageHeader } from '../../components/pages-components/page-header/page-header';

@Component({
  selector: 'app-tasks',
  imports: [PageHeader],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {}
