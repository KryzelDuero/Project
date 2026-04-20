import { Component } from '@angular/core';

interface Feature {
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-features',
  standalone: true,
  templateUrl: './features.component.html',
  styleUrl: './features.component.css'
})
export class FeaturesComponent {
  features: Feature[] = [
    {
      title: 'Task Management',
      icon: 'layout-dashboard',
      description: 'The system lets users create, assign, track, and manage tasks efficiently.'
    },
    {
      title: 'Detailed Analytics',
      icon: 'bar-chart',
      description: 'The system provides data insights, charts, and reports to help users understand performance or progress.'
    },
    {
      title: 'User Management',
      icon: 'users',
      description: 'The system allows administrators to manage accounts, assign roles, and control permissions.'
    }
  ];
}
