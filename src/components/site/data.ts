import resumeAsset from "@/assets/resume.pdf.asset.json";

export const links = {
  email: "sugugalag@gmail.com",
  github: "https://github.com/suguslove10",
  linkedin: "https://www.linkedin.com/in/suguresh/",
  resume: resumeAsset.url,
  grafana: "https://grafana.thesugu.com",
  site: "https://thesugu.com",
  snapbase: "https://getsnapbase.com",
  status: "https://status.thesugu.com",
};

export const projects: {
  no: string; title: string; kind: string; problem: string; body: string;
  metrics: [string, string][]; tags: string[]; href?: string; repo?: string;
}[] = [
  {
    no: "01",
    title: "SnapBase",
    kind: "Solo SaaS",
    problem: "Database backups are easy to forget and painful to prove for compliance.",
    body: "A production database-backup SaaS I built and shipped alone — Go/Gin, Next.js 14, PostgreSQL and MinIO. Multi-cloud storage (S3, R2, B2, Wasabi, MinIO), GitHub & Google sign-in, roles, AES-256 encryption, audit logs, compliance PDFs, anomaly detection, Razorpay billing. Self-hosted on Dokploy behind Cloudflare.",
    metrics: [["5", "storage clouds"], ["AES-256", "encryption"], ["1", "person team"]],
    tags: ["Go", "Next.js", "PostgreSQL", "MinIO", "Dokploy", "Cloudflare"],
    href: "https://getsnapbase.com",
    repo: "https://github.com/suguslove10/SnapBase",
  },
  {
    no: "02",
    title: "Fintech Platform Ops",
    kind: "Production",
    problem: "A live financial-services platform processing 2,000+ user records a day needs someone who owns it end to end.",
    body: "Primary on-call for Rakshitha Finserv. Dokploy-managed Docker Swarm (1 manager, 2 private workers) on EC2, Next.js on Amplify, Node APIs, BullMQ workers, Redis and MongoDB Atlas across staging and production.",
    metrics: [["2,000+", "records / day"], ["−35%", "AWS cost"], ["24/7", "ownership"]],
    tags: ["EC2", "Docker Swarm", "Dokploy", "Amplify", "Redis", "MongoDB"],
  },
  {
    no: "03",
    title: "EKS & Cost Overhaul",
    kind: "Cloud",
    problem: "Slow, error-prone releases and an AWS bill of around ₹1,00,000 a month.",
    body: "Terraform-provisioned VPC, 3-node EKS, RDS and IAM. GitHub Actions + Jenkins pipelines with rolling updates and automatic rollback. Right-sized nodes, removed dead storage and added an S3 VPC endpoint.",
    metrics: [["−55%", "monthly spend"], ["30→5m", "deploy time"], ["−40%", "detect time"]],
    tags: ["EKS", "Terraform", "GitHub Actions", "Jenkins", "Prometheus"],
  },
  {
    no: "04",
    title: "K3s Observability Stack",
    kind: "GitOps",
    problem: "Self-hosted services running blind — no metrics, logs or uptime checks.",
    body: "Prometheus, Grafana, Loki and Alertmanager on k3s across two self-hosted VMs, deployed with ArgoCD. Traefik with Let's Encrypt SSL, Gatus for uptime. Live at grafana.thesugu.com and status.thesugu.com.",
    metrics: [["2", "self-hosted VMs"], ["GitOps", "deployed"], ["Live", "status page"]],
    tags: ["k3s", "ArgoCD", "Grafana", "Loki", "Traefik", "Gatus"],
    href: "https://status.thesugu.com",
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Cloud", items: ["AWS", "EC2", "EKS", "VPC", "RDS", "S3", "CloudFront", "Lambda", "Azure", "GCP"] },
  { group: "Containers", items: ["Docker", "Docker Swarm", "Dokploy", "Kubernetes", "k3s", "Helm"] },
  { group: "IaC & CI/CD", items: ["Terraform", "GitHub Actions", "Jenkins", "ArgoCD"] },
  { group: "Observability", items: ["Prometheus", "Grafana", "Loki", "Alertmanager", "CloudWatch", "Gatus"] },
  { group: "Dev & Data", items: ["Node.js", "Next.js", "Go", "PostgreSQL", "MongoDB", "Redis", "BullMQ", "MinIO"] },
  { group: "Systems", items: ["Linux", "Bash", "Python", "Traefik", "Nginx", "DNS", "SSL/TLS", "Cloudflare"] },
];

export const journey = [
  {
    when: "May 2026 — now",
    role: "Cloud & DevOps Engineer",
    org: "Social Braynz",
    place: "Bengaluru",
    points: [
      "Own AWS and production ops for Rakshitha Finserv — 2,000+ user records a day",
      "Run a Dokploy Docker Swarm on EC2 plus Amplify, Redis/BullMQ and MongoDB Atlas",
      "Ship features with AI-assisted coding alongside infra work",
      "Cut an internal project's AWS bill ~30–35% (₹10k → ₹6.5–7k)",
    ],
  },
  {
    when: "May 2025 — Apr 2026",
    role: "Cloud & DevOps Engineer",
    org: "Seabed2Crest Technologies",
    place: "Bengaluru",
    points: [
      "Owned dev, staging and prod on EC2, 3-node EKS, VPC, RDS, IAM, S3",
      "Deploys from 30 min to 5 min with GitHub Actions & Jenkins",
      "~40% faster incident detection with Prometheus, Grafana, CloudWatch",
      "AWS spend from ~₹1,00,000 to ₹45,000 a month",
    ],
  },
  {
    when: "Oct 2024 — Jan 2025",
    role: "AWS Cloud Intern",
    org: "F13 Technologies",
    place: "Remote",
    points: [
      "Designed solutions on EC2, S3, Lambda, DynamoDB and API Gateway",
      "Built an HRMS on Lambda + DynamoDB + Cognito",
      "Service Recommendation System and Cloud Migration Strategy Planner",
    ],
  },
  {
    when: "2020 — 2024",
    role: "B.E. Electronics & Computer Engineering",
    org: "Reva University",
    place: "Bengaluru",
    points: ["Self-taught Linux, cloud and DevOps alongside coursework"],
  },
];

export const certs = [
  { name: "AWS Partner Technical Accredited", by: "Amazon Web Services" },
  { name: "AWS Well-Architected Proficient", by: "Amazon Web Services" },
  { name: "DevOps Fundamentals", by: "IBM CEP" },
  { name: "Perform Foundational Infrastructure Tasks", by: "Google Cloud" },
];
