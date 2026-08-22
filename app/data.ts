export const profile = {
  name: "Reemus Janus J",
  title: "DevOps Engineer",
  location: "India",
  phone: "+91 96009 62847",
  email: "reemusjanus1232@gmail.com",
  linkedin: "linkedin.com/in/reemusjanus",
  linkedinUrl: "https://linkedin.com/in/reemusjanus",
  summary:
    "DevOps Engineer with 4+ years managing AWS cloud infrastructure, Jenkins and GitHub Actions CI/CD pipelines, Docker-based containerized environments, and Linux server administration. Proven track record in IAM security hardening, Prometheus/Grafana/Logstash observability, incident response with structured RCA, VPC/ALB/DNS networking, and cloud cost optimization. Skilled in Python and Bash automation, Nginx configuration, and cross-functional collaboration with development teams.",
};

export const stats = [
  { label: "Years experience", value: "4+" },
  { label: "Uptime maintained", value: "99.9%" },
  { label: "Deploy time cut", value: "40%" },
  { label: "Critical CVEs cut", value: "60%" },
];

export const pipeline = [
  { stage: "BUILD", detail: "Jenkins / GitHub Actions" },
  { stage: "SCAN", detail: "Trivy / SonarQube / Snyk" },
  { stage: "DEPLOY", detail: "Blue-green / Canary" },
  { stage: "OBSERVE", detail: "Prometheus / Grafana" },
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Cloud & Infrastructure",
    items: [
      "AWS EC2", "AWS S3", "AWS RDS", "AWS EKS", "AWS IAM",
      "AWS VPC", "ALB/NLB", "Route53", "AWS WAF", "AWS CloudWatch",
      "GCP", "Azure", "DigitalOcean",
    ],
  },
  {
    category: "CI/CD",
    items: ["Jenkins", "GitHub Actions", "GitLab CI", "Argo CD"],
  },
  {
    category: "Containers & Orchestration",
    items: ["Docker", "Kubernetes", "ECS", "EKS"],
  },
  {
    category: "Monitoring, Logging & Alerting",
    items: [
      "Prometheus", "Grafana", "Logstash",
      "CloudWatch Logs Insights", "Alertmanager",
    ],
  },
  {
    category: "Infrastructure as Code",
    items: ["Terraform", "CloudFormation", "Ansible"],
  },
  {
    category: "Scripting & Automation",
    items: ["Python", "Bash", "YAML", "Groovy"],
  },
  {
    category: "Networking & Security",
    items: ["VPC", "VPN", "ALB/NLB", "Route53", "DNS", "TLS", "Security Groups", "IAM", "WAF"],
  },
  {
    category: "DevSecOps",
    items: ["Trivy", "SonarQube", "OWASP ZAP", "Snyk", "HashiCorp Vault", "AWS Secrets Manager"],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "MariaDB", "AWS RDS"],
  },
  {
    category: "Web Server & OS",
    items: ["Nginx", "Apache", "Linux", "macOS"],
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "DevOps Engineer",
    company: "Sodisys",
    period: "April 2025 — Present",
    points: [
      "Manage production AWS infrastructure for a multi-tenant ERP platform — 11 Node.js microservices, 2 React front-ends, 1,000+ isolated RDS databases — sustaining 99.9% uptime via autoscaling EKS clusters across multiple availability zones.",
      "Build and maintain Jenkins and GitHub Actions CI/CD pipelines with blue-green and canary strategies, cutting mean deployment time by 40% and enabling zero-downtime releases.",
      "Enforce least-privilege IAM policies, OIDC-based role federation for CI/CD workloads, and automated secret rotation via AWS Secrets Manager, maintaining ISO 27001/GDPR-compliant controls.",
      "Provision all infrastructure via Terraform with remote state in S3 + DynamoDB, reducing environment spin-up from days to under 2 hours.",
      "Run Prometheus + Grafana + CloudWatch Logs Insights + Alertmanager with Slack routing, achieving sub-5-minute MTTA on P1 incidents and cutting false-positive alerts by 45%.",
      "Implemented DevSecOps pipeline gates (Trivy, SonarQube, OWASP ZAP, Snyk), reducing critical CVEs in production by over 60%.",
    ],
  },
  {
    role: "DevOps Engineer",
    company: "Tech Butomy",
    period: "June 2023 — March 2025",
    points: [
      "Designed multi-region AWS and GCP infrastructure with Terraform and CloudFormation, reducing provisioning errors by 50% and giving dev/staging/prod environment parity.",
      "Built Jenkins and GitHub Actions pipelines with automated rollback triggers, cutting failed releases by 35% and reducing release cycle from 3 days to under 6 hours.",
      "Configured HPA and Cluster Autoscaler on EKS, cutting over-provisioning cost by 25% while holding sub-200ms p99 latency.",
      "Set up Prometheus + Grafana dashboards on the RED method and centralized CloudWatch logging, catching 3 critical regressions before user impact.",
      "Led L2/L3 incident response with structured RCA, reducing P1 incident frequency by 35% over two quarters.",
      "Right-sized EC2 instances with dev teams in Agile sprints, cutting monthly cloud spend by 18% without degrading SLAs.",
    ],
  },
  {
    role: "Junior DevOps Engineer",
    company: "Soften Technologies",
    period: "January 2022 — March 2023",
    points: [
      "Secured core AWS services (EC2, S3, RDS, IAM, VPC) for 10+ production Linux workloads; security group and IAM refactoring eliminated 100% of overpermissioned roles flagged in audit.",
      "Built reusable Terraform modules with remote state in S3 + DynamoDB, cutting manual environment setup time by 60% across 4 environments.",
      "Wrote Bash automation for golden AMI creation and nightly RDS snapshots, achieving under 1 hour RTO for critical services.",
      "Bootstrapped Jenkins and GitLab CI pipelines for 5 applications and containerized services with Docker, accelerating the team's first automated deployment by 2 weeks.",
    ],
  },
];

export type Project = {
  name: string;
  tag: string;
  tech: string[];
  points: string[];
};

export const projects: Project[] = [
  {
    name: "Sodisys Enterprise Platform",
    tag: "Cloud-based ERP ecosystem",
    tech: ["AWS", "Docker", "Terraform", "Jenkins", "GitHub Actions", "Prometheus", "Grafana", "Logstash", "Nginx", "Node.js", "React"],
    points: [
      "Deployed a multi-tenant ERP with 11 backend microservices and 2 React front-ends on EKS with auto-scaling and secure networking, supporting 1,000+ client RDS databases.",
      "Built CI/CD pipelines integrating test, build, security scan, and blue-green deployment stages; automated VPC, IAM, ALB, and security group infrastructure via Terraform modules.",
      "Set up Prometheus + Grafana dashboards and Logstash-based log aggregation, enforcing ISO 27001 and GDPR compliance including encryption at rest and in transit.",
    ],
  },
  {
    name: "E-Commerce Platform Deployments",
    tag: "Multi-site containerized hosting",
    tech: ["Docker", "Kubernetes", "Nginx", "Apache", "DigitalOcean", "GCP"],
    points: [
      "Deployed and scaled buddyuae.com, hrmentor.co.uk, and renetradelines.com on Docker/Kubernetes with Nginx reverse proxy and GCP hosting.",
      "Achieved 99.9% uptime through container orchestration and automated rollout strategies.",
    ],
  },
  {
    name: "Blood Bank Management System",
    tag: "Donor management application",
    tech: ["Python", "MySQL", "Docker", "GitLab CI/CD", "Bash"],
    points: [
      "Developed and containerized a donor management application with automated registration and inventory workflows.",
      "Deployed on cloud infrastructure with CI/CD automation and scheduled database backup scripts.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Anna University",
    period: "2020 — 2022",
  },
  {
    degree: "Bachelor of Computer Science (BSc)",
    school: "Manonmaniam Sundaranar University",
    period: "2017 — 2020",
  },
];

export const certifications = ["DevOps Engineer Certification — Soften Technologies"];
