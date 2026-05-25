import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { PageHeader } from '../../components/pages-components/page-header/page-header';

@Component({
  selector: 'app-add-tasks',
  imports: [PageHeader],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './add-tasks.html',
  styleUrl: './add-tasks.css',
})
export class AddTasks {}
