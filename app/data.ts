// Single source of truth for the portfolio.
// Every claim here mirrors the CV (public/cv/*.pdf) so recruiters see the same story in both places.

export const siteUrl = "https://porfolio-peach-pi.vercel.app";

export const profile = {
  name: "Reemus Janus J",
  firstName: "Reemus",
  title: "DevOps & Cloud Engineer",
  focus: ["AWS", "Kubernetes", "Terraform", "CI/CD", "Linux"],
  location: "India",
  timezone: "IST · UTC+5:30",
  phone: "+91 96009 62847",
  email: "reemusjanus1232@gmail.com",
  linkedin: "linkedin.com/in/reemus-janus-j",
  linkedinUrl: "https://www.linkedin.com/in/reemus-janus-j",
  experience: "4.5+ years",
  notice: "Serving notice, available from 2 Jan 2027",
  workAuth: "Employer-sponsored visa / work permit required",
  headline: "I keep production platforms fast, secure and calm.",
  summary:
    "DevOps and Cloud Engineer with 4.5+ years running production AWS infrastructure for multi-tenant SaaS and ERP platforms. I build on Amazon EKS, automate everything with Terraform, ship through secure CI/CD pipelines, and own observability, incident response and backup and recovery end to end.",
};

export const cvs = [
  { label: "International / EU", note: "Relocation across the EU", href: "/cv/Reemus-Janus-J-CV-EU.pdf" },
  { label: "GCC / Middle East", note: "Relocation to the UAE & GCC", href: "/cv/Reemus-Janus-J-CV-GCC.pdf" },
  { label: "Singapore / Malaysia", note: "Employment Pass relocation", href: "/cv/Reemus-Janus-J-CV-Singapore-Malaysia.pdf" },
  { label: "India", note: "Roles across India", href: "/cv/Reemus-Janus-J-CV-India.pdf" },
];

export const primaryCv = cvs[0];

export const glance = [
  { k: "Experience", v: "4.5+ years in DevOps & Cloud" },
  { k: "Currently", v: "DevOps Engineer, Sodisys" },
  { k: "Based in", v: "India · IST (UTC+5:30)" },
  { k: "Relocation", v: "EU · GCC · Singapore · Malaysia" },
  { k: "Work authorisation", v: "Employer-sponsored visa required" },
  { k: "Available from", v: "2 January 2027 (serving notice)" },
];

export const metrics = [
  { value: "99.9", suffix: "%", label: "Platform uptime", detail: "Multi-tenant ERP on Amazon EKS" },
  { value: "1,000", suffix: "+", label: "Isolated RDS databases", detail: "Per-tenant data isolation in production" },
  { value: "40", suffix: "%", label: "Faster deployments", detail: "Blue-green & canary pipelines" },
  { value: "60", suffix: "%+", label: "Fewer critical vulnerabilities", detail: "Trivy · SonarQube · ZAP · Snyk gates" },
];

export type Region = {
  name: string;
  places: string;
  permit: string;
  overlap: string;
};

export const regions: Region[] = [
  {
    name: "European Union",
    places: "Germany · Netherlands · Ireland · Poland · Nordics & across the EU",
    permit: "EU Blue Card or national work permit, employer-sponsored",
    overlap: "IST is 3h30–4h30 ahead of CET, so mornings in Europe are afternoons for me",
  },
  {
    name: "GCC",
    places: "UAE · Saudi Arabia · Qatar · Kuwait · Bahrain · Oman",
    permit: "Employment visa, employer-sponsored",
    overlap: "1h30–2h30 from GST/AST, nearly the same working day",
  },
  {
    name: "Singapore",
    places: "Singapore",
    permit: "Employment Pass (EP), employer-sponsored",
    overlap: "2h30 behind SGT, so most of the working day overlaps",
  },
  {
    name: "Malaysia",
    places: "Kuala Lumpur · Penang · Cyberjaya",
    permit: "Employment Pass, employer-sponsored",
    overlap: "2h30 behind MYT, so most of the working day overlaps",
  },
];

export type Job = {
  role: string;
  company: string;
  period: string;
  duration: string;
  context: string;
  highlights: string[];
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    role: "DevOps Engineer",
    company: "Sodisys",
    period: "Apr 2025 — Present",
    duration: "Current",
    context: "Multi-tenant ERP platform · 11 Node.js microservices · 2 React frontends · 1,000+ isolated RDS databases",
    highlights: ["99.9% uptime", "40% faster deploys", "60%+ fewer critical vulns"],
    points: [
      "Operate production AWS infrastructure for a multi-tenant ERP platform with 11 Node.js microservices, two React frontends and more than 1,000 isolated RDS databases.",
      "Run Amazon EKS workloads with autoscaling, high availability and secure networking, supporting 99.9% platform uptime.",
      "Engineer Jenkins and GitHub Actions pipelines with blue-green and canary releases, cutting deployment time by 40%.",
      "Provision VPC, NAT Gateway, ALB, IAM, EKS and RDS with Terraform, with remote state in S3 and DynamoDB.",
      "Integrate Trivy, SonarQube, OWASP ZAP and Snyk into delivery pipelines, reducing critical vulnerabilities by more than 60%.",
      "Run observability on Prometheus, Grafana, CloudWatch Logs Insights and Alertmanager, with Slack alerting for incident response.",
      "Enforce IAM least privilege, OIDC-based CI/CD authentication and AWS Secrets Manager for secrets.",
      "Automate RDS backups, S3 lifecycle policies and MinIO replication, and keep a production-mirrored environment for release validation and L2/L3 incident reproduction.",
    ],
    stack: ["AWS", "Amazon EKS", "Terraform", "Jenkins", "GitHub Actions", "Prometheus", "Grafana", "Secrets Manager"],
  },
  {
    role: "DevOps Engineer",
    company: "Tech Butomy",
    period: "Jun 2023 — Mar 2025",
    duration: "1 yr 10 mos",
    context: "AWS & GCP infrastructure across development, staging and production",
    highlights: ["Multi-cloud IaC", "Automated rollback", "L2/L3 incident RCA"],
    points: [
      "Designed and maintained AWS and GCP infrastructure with Terraform and CloudFormation across dev, staging and production.",
      "Built Jenkins and GitHub Actions pipelines for Node.js and React apps with automated deployment and rollback.",
      "Ran containerised workloads on Amazon EKS with Horizontal Pod Autoscaler and Cluster Autoscaler.",
      "Built Prometheus and Grafana dashboards with centralised CloudWatch logging for health, performance and utilisation.",
      "Investigated L2/L3 production incidents, led root cause analysis and shipped permanent corrective actions.",
      "Optimised EC2 and Linux application servers for performance and lower cloud spend, and managed VPC, subnets, NAT, load balancers, Route 53 and security groups through Terraform modules.",
    ],
    stack: ["AWS", "GCP", "Terraform", "CloudFormation", "EKS", "HPA", "CloudWatch"],
  },
  {
    role: "Junior DevOps Engineer",
    company: "Soften Technologies",
    period: "Jan 2022 — Mar 2023",
    duration: "1 yr 3 mos",
    context: "10+ production Linux workloads on AWS",
    highlights: ["Reusable Terraform modules", "Backup automation", "Docker & Nginx"],
    points: [
      "Administered AWS EC2, S3, RDS, IAM and VPC resources supporting more than 10 production Linux workloads.",
      "Developed reusable Terraform modules for EC2, VPC, RDS, S3 and IAM.",
      "Automated AMI creation, RDS snapshots, database backups and recovery workflows with Bash.",
      "Configured Jenkins and GitLab CI pipelines for build, test and deployment.",
      "Containerised applications with Docker and configured Nginx reverse proxy and routing.",
    ],
    stack: ["AWS", "Terraform", "Bash", "Jenkins", "GitLab CI", "Docker", "Nginx"],
  },
];

export type CaseStudy = {
  index: string;
  name: string;
  kicker: string;
  problem: string;
  approach: string;
  outcome: string;
  tech: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    index: "01",
    name: "Production Simulation & Infrastructure Automation",
    kicker: "Release safety",
    problem: "Infrastructure issues and risky releases were hard to reproduce outside production.",
    approach:
      "Built a production-mirrored simulation environment on AWS and Amazon EKS. Provisioning and environment configuration are automated with Terraform and Bash.",
    outcome: "Changes are validated before release, and L2/L3 incidents can be reproduced safely for root cause analysis.",
    tech: ["AWS", "Terraform", "Amazon EKS", "Linux", "Bash"],
  },
  {
    index: "02",
    name: "Cloud Database Backup & Recovery Automation",
    kicker: "Data resilience",
    problem: "1,000+ tenant databases need backups that are reliable, cost-controlled and recoverable.",
    approach:
      "Automated backup workflows for AWS RDS and MariaDB, with S3 lifecycle management and replication between AWS S3 and MinIO.",
    outcome: "A second, independent copy of tenant data and a repeatable recovery path.",
    tech: ["AWS RDS", "S3", "MinIO", "MariaDB", "Bash"],
  },
  {
    index: "03",
    name: "E-Commerce Platform Deployments",
    kicker: "Multi-cloud hosting",
    problem: "Three production e-commerce websites needed consistent, low-touch hosting across providers.",
    approach:
      "Deployed and maintained the sites on Docker and Kubernetes behind an Nginx reverse proxy across DigitalOcean and GCP.",
    outcome: "Automated rollouts and one consistent operating model for all three production sites.",
    tech: ["Docker", "Kubernetes", "Nginx", "DigitalOcean", "GCP"],
  },
];

export type SkillGroup = { category: string; items: string[] };

export const skills: SkillGroup[] = [
  { category: "Cloud", items: ["AWS EC2", "Amazon EKS", "RDS", "S3", "IAM", "VPC", "ALB / NLB", "Route 53", "CloudWatch", "Secrets Manager", "GCP", "DigitalOcean"] },
  { category: "Containers & Orchestration", items: ["Docker", "Kubernetes", "Amazon EKS", "Helm", "Horizontal Pod Autoscaler", "Cluster Autoscaler"] },
  { category: "Infrastructure as Code", items: ["Terraform", "AWS CloudFormation", "Ansible"] },
  { category: "CI/CD & GitOps", items: ["Jenkins", "GitHub Actions", "GitLab CI", "Argo CD", "Git", "Blue-Green", "Canary"] },
  { category: "Observability", items: ["Prometheus", "Grafana", "Alertmanager", "CloudWatch Logs Insights", "Loki", "Promtail"] },
  { category: "Security & DevSecOps", items: ["Trivy", "SonarQube", "OWASP ZAP", "Snyk", "IAM least privilege", "OIDC federation"] },
  { category: "Networking", items: ["VPC & Subnets", "NAT Gateway", "ALB / NLB", "Route 53", "DNS", "TLS", "Security Groups"] },
  { category: "Systems & Data", items: ["Linux", "Bash", "Python", "YAML", "Groovy", "Nginx", "Apache", "MariaDB", "MySQL", "PostgreSQL"] },
];

export const marquee = [
  "AWS", "Amazon EKS", "Kubernetes", "Terraform", "Docker", "Helm", "Argo CD", "Jenkins",
  "GitHub Actions", "GitLab CI", "Prometheus", "Grafana", "Loki", "Trivy", "SonarQube", "Snyk",
  "OWASP ZAP", "CloudFormation", "Ansible", "GCP", "Linux", "Nginx", "PostgreSQL", "MariaDB",
];

export const principles = [
  { title: "Automate it once", body: "If something gets clicked twice, it becomes Terraform, a pipeline or a script, reviewed and versioned." },
  { title: "Secure by default", body: "Least-privilege IAM, OIDC instead of long-lived keys, and security scanners as gates in the pipeline." },
  { title: "Measure everything", body: "Dashboards, alerts and logs come before the incident, so problems surface before users report them." },
  { title: "Recover without drama", body: "Automated backups, releases that roll back, and a production mirror to reproduce failures." },
];

export const education = [
  { degree: "Master of Computer Applications (MCA)", level: "Postgraduate · Master's degree", school: "Anna University", period: "2020 — 2022" },
  { degree: "Bachelor of Science in Computer Science", level: "Undergraduate · Bachelor's degree", school: "Manonmaniam Sundaranar University", period: "2017 — 2020" },
];

export const certifications = [{ name: "DevOps Engineer Certification", issuer: "Soften Technologies" }];
