import { Injectable } from '@angular/core';

export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  tags: string[];
}

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  private readonly projects: Project[] = [
    {
      id: 1,
      title: 'CI/CD Pipeline Automation',
      description:
        'Automated deployment pipeline reducing release time by 70% using GitHub Actions and ArgoCD.',
      imageUrl: 'assets/project-cicd.svg',
      category: 'DevOps',
      tags: ['Docker', 'ArgoCD', 'GitHub Actions'],
    },
    {
      id: 2,
      title: 'Kubernetes Cluster Setup',
      description:
        'Production-grade K8s cluster with monitoring, logging and auto-scaling on bare metal.',
      imageUrl: 'assets/project-k8s.svg',
      category: 'Infrastructure',
      tags: ['Kubernetes', 'Prometheus', 'Grafana'],
    },
    {
      id: 3,
      title: 'Infrastructure as Code',
      description:
        'Complete AWS infrastructure managed with Terraform modules and automated drift detection.',
      imageUrl: 'assets/project-iac.svg',
      category: 'Automation',
      tags: ['Terraform', 'AWS', 'Ansible'],
    },
    {
      id: 4,
      title: 'Database Backup Automation',
      description:
        'Zero-downtime backup and disaster recovery solution for Oracle and PostgreSQL clusters.',
      imageUrl: 'assets/project-backup.svg',
      category: 'Automation',
      tags: ['RMAN', 'PostgreSQL', 'Bash'],
    },
  ];

  getProjects(): Project[] {
    return this.projects;
  }
}
