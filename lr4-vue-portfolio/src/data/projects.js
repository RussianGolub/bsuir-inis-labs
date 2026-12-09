import cicdImage from '../assets/project-cicd.svg';
import k8sImage from '../assets/project-k8s.svg';
import iacImage from '../assets/project-iac.svg';

const projects = [
  {
    id: 1,
    title: 'CI/CD Pipeline Automation',
    description:
      'Automated deployment pipeline reducing release time by 70% using GitHub Actions and ArgoCD.',
    category: 'DevOps',
    tags: ['Docker', 'ArgoCD', 'GitHub Actions'],
    imageUrl: cicdImage,
  },
  {
    id: 2,
    title: 'Kubernetes Cluster Setup',
    description:
      'Production-grade K8s cluster with monitoring, logging and auto-scaling on bare metal.',
    category: 'Infrastructure',
    tags: ['Kubernetes', 'Prometheus', 'Grafana'],
    imageUrl: k8sImage,
  },
  {
    id: 3,
    title: 'Infrastructure as Code',
    description:
      'Complete AWS infrastructure managed with Terraform modules and automated drift detection.',
    category: 'Automation',
    tags: ['Terraform', 'AWS', 'Ansible'],
    imageUrl: iacImage,
  },
];

export default projects;
