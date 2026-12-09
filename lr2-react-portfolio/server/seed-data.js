const cicdImage = '/projects/project-cicd.svg';
const k8sImage = '/projects/project-k8s.svg';
const iacImage = '/projects/project-iac.svg';

const projects = [
  {

    title: 'CI/CD Pipeline Automation',
    description:
      'Automated deployment pipeline reducing release time by 70% using GitHub Actions and ArgoCD.',
    category: 'DevOps',
    tags: ['Docker', 'ArgoCD', 'GitHub Actions'],
    imageUrl: cicdImage,
  },
  {

    title: 'Kubernetes Cluster Setup',
    description:
      'Production-grade K8s cluster with monitoring, logging and auto-scaling on bare metal.',
    category: 'Infrastructure',
    tags: ['Kubernetes', 'Prometheus', 'Grafana'],
    imageUrl: k8sImage,
  },
  {

    title: 'Infrastructure as Code',
    description:
      'Complete AWS infrastructure managed with Terraform modules and automated drift detection.',
    category: 'Automation',
    tags: ['Terraform', 'AWS', 'Ansible'],
    imageUrl: iacImage,
  },
];

export default projects;

