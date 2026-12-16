/**
 * ====================================================================
 * CLOUD & DEVOPS ENGINEERING DOMAIN - COMPREHENSIVE CURRICULUM DATASET
 * 100% Real-World Curriculum, Verified Resources, Projects & Terminal Labs
 * ====================================================================
 */

window.CLOUD_DEVOPS_DATA = {
    metadata: {
        domain: "Cloud Computing & DevOps Engineering",
        targetAudience: "2nd Year Engineering Students (Semesters 3 & 4)",
        durationWeeks: 52,
        totalTopics: 180,
        version: "2.0.0",
        lastUpdated: "2026-10-26"
    },

    // 8 Core Modules for 2nd Year Curriculum
    modules: [
        {
            id: "mod-1",
            number: "01",
            title: "Linux System Administration, Shell Scripting & Networking",
            shortDesc: "Master the operating system that powers 90%+ of cloud infrastructure. Processes, permissions, systemd, SSH, and Bash automation.",
            icon: "fa-brands fa-linux",
            badge: "Foundational • Weeks 1-6",
            accentColor: "#f59e0b",
            topicsCount: 18,
            keySkills: ["Linux CLI", "Bash Scripting", "Systemd Services", "User & File Permissions", "SSH Key Management", "TCP/IP & DNS"],
            summary: "Covers the command-line interface, filesystem hierarchy (FHS), process management with top/ps/kill, crontabs, log parsing with grep/sed/awk, networking commands (curl, netstat, ip, dig), and writing production shell automation scripts.",
            prerequisites: "Basic computer literacy"
        },
        {
            id: "mod-2",
            number: "02",
            title: "Git, Distributed Version Control & Collaborative GitOps",
            shortDesc: "Version control as the single source of truth for code and infrastructure. Branching strategies, rebasing, merge conflicts, and GitOps.",
            icon: "fa-brands fa-git-alt",
            badge: "Version Control • Weeks 7-10",
            accentColor: "#f43f5e",
            topicsCount: 12,
            keySkills: ["Git Internals", "Trunk-Based Development", "Git Flow", "Interactive Rebase", "Pull Request Reviews", "Git Hooks"],
            summary: "Learn Git plumbing vs porcelain commands, managing commit history with rebase vs merge, writing pre-commit security hooks (detecting secrets), resolving conflicts, and managing repositories at team scale.",
            prerequisites: "Linux CLI basics"
        },
        {
            id: "mod-3",
            number: "03",
            title: "Containerization Mastery with Docker & Multi-Stage Images",
            shortDesc: "Package applications with all dependencies into immutable, lightweight containers. Dockerfiles, multi-stage builds, and Docker Compose.",
            icon: "fa-brands fa-docker",
            badge: "Containerization • Weeks 11-18",
            accentColor: "#00d9ff",
            topicsCount: 20,
            keySkills: ["Docker Architecture", "Dockerfile Optimization", "Multi-Stage Builds", "Docker Compose", "Container Networking", "Volume Persistence"],
            summary: "Deep dive into Linux cgroups, namespaces, and union filesystems. Writing secure, non-root Dockerfiles with minimal alpine/distroless base images, docker-compose multi-service orchestrations, and container security scanning with Trivy.",
            prerequisites: "Linux & Shell Scripting"
        },
        {
            id: "mod-4",
            number: "04",
            title: "Container Orchestration with Kubernetes (K8s) & Helm",
            shortDesc: "Automate deployment, scaling, and self-healing of microservices at cloud scale. Pods, Deployments, Services, Ingress, and Helm charts.",
            icon: "fa-solid fa-dharmachakra",
            badge: "Orchestration • Weeks 19-28",
            accentColor: "#38bdf8",
            topicsCount: 24,
            keySkills: ["K8s Architecture", "Pods & Deployments", "Services & Ingress", "ConfigMaps & Secrets", "Horizontal Pod Autoscaler (HPA)", "Helm Package Manager"],
            summary: "Understand the K8s control plane (API server, etcd, scheduler, controller-manager) and worker nodes (kubelet, kube-proxy, CRI). Declarative YAML configurations, RollingUpdates vs Canary deployments, persistent volume claims, and templating with Helm.",
            prerequisites: "Docker Containers"
        },
        {
            id: "mod-5",
            number: "05",
            title: "AWS Cloud Infrastructure & Core Architectural Services",
            shortDesc: "Deploy scalable, highly-available enterprise systems on Amazon Web Services. EC2, VPC, S3, IAM, RDS, Lambda, and CloudWatch.",
            icon: "fa-brands fa-aws",
            badge: "Cloud Computing • Weeks 29-36",
            accentColor: "#ff9900",
            topicsCount: 26,
            keySkills: ["AWS VPC & Subnetting", "EC2 & Auto Scaling", "IAM Least Privilege", "S3 Storage Classes", "RDS & DynamoDB", "AWS Lambda Serverless"],
            summary: "Design resilient cloud architectures across Multiple Availability Zones. Private/Public subnets, NAT Gateways, Internet Gateways, Security Groups vs NACLs, IAM roles and policies, S3 lifecycle policies, Application Load Balancers, and AWS CloudWatch alarms.",
            prerequisites: "Networking & Linux fundamentals"
        },
        {
            id: "mod-6",
            number: "06",
            title: "Infrastructure as Code (IaC) with Terraform & Ansible",
            shortDesc: "Manage cloud infrastructure declaratively as software code. Terraform state, modules, variables, and automated Ansible configuration.",
            icon: "fa-solid fa-code-merge",
            badge: "IaC & Automation • Weeks 37-42",
            accentColor: "#a855f7",
            topicsCount: 16,
            keySkills: ["Terraform HCL Syntax", "Remote State & S3 Locking", "Reusable Terraform Modules", "Plan & Apply Workflows", "Ansible Playbooks", "Configuration Management"],
            summary: "Ditch manual console clicking for immutable Infrastructure as Code. Master Terraform providers, state locking with AWS DynamoDB, writing modular reusable cloud blueprints, drift detection, and automated server configuration using Ansible agentless playbooks.",
            prerequisites: "AWS Cloud & Linux"
        },
        {
            id: "mod-7",
            number: "07",
            title: "Production CI/CD Pipelines with GitHub Actions & ArgoCD",
            shortDesc: "Continuous Integration and Continuous Deployment for automated testing, Docker container building, and GitOps deployments.",
            icon: "fa-solid fa-arrows-spin",
            badge: "CI/CD & GitOps • Weeks 43-48",
            accentColor: "#00f5a0",
            topicsCount: 18,
            keySkills: ["GitHub Actions Workflows", "Automated Lint & Test", "Container Registry Pushes", "GitOps with ArgoCD", "Blue-Green & Canary Rollouts", "Zero-Downtime Deploys"],
            summary: "Construct industrial CI/CD workflows: triggering on pull requests, running automated unit tests, building and caching multi-arch Docker images, pushing to Amazon ECR, and synchronizing Kubernetes cluster state automatically using ArgoCD GitOps controllers.",
            prerequisites: "Git, Docker & Kubernetes"
        },
        {
            id: "mod-8",
            number: "08",
            title: "Observability, SRE, Monitoring & Chaos Engineering",
            shortDesc: "Keep production systems reliable and fast. Metrics with Prometheus, visualizations in Grafana, distributed tracing, and SLA/SLO engineering.",
            icon: "fa-solid fa-chart-line",
            badge: "SRE & Monitoring • Weeks 49-52",
            accentColor: "#06b6d4",
            topicsCount: 16,
            keySkills: ["Prometheus Metrics (PromQL)", "Grafana Dashboards", "AlertManager Pager Duty", "Loki & ELK Centralized Logs", "SLO / SLI / Error Budgets", "Incident Postmortems"],
            summary: "Learn Google Site Reliability Engineering (SRE) principles: defining Service Level Indicators (SLIs), Service Level Objectives (SLOs), and managing error budgets. Deploying Prometheus scraping daemons, custom Grafana dashboards, AlertManager webhooks, and log aggregation with Grafana Loki.",
            prerequisites: "Kubernetes & Cloud Infrastructure"
        }
    ],

    // 52-Week Curriculum Breakdown (Divided across 4 Quarters / Semesters 3 & 4)
    weeks: [
        {
            week: 1,
            quarter: "Quarter 1 (Semester 3)",
            module: "Linux & Networking",
            title: "Linux Command Line Mastery & Filesystem Hierarchy",
            objectives: "Navigate the Linux directory tree (FHS), master file operations, inspect text files with head/tail/cat/less, and manage file permissions (chmod, chown).",
            commandToLearn: "ls -la, chmod 755 script.sh, chown user:group file, df -h, du -sh *",
            lab: "Set up Ubuntu 24.04 LTS on VirtualBox / WSL2, configure non-root sudoer user, and explore /etc, /var, /proc directories."
        },
        {
            week: 2,
            quarter: "Quarter 1 (Semester 3)",
            module: "Linux & Networking",
            title: "Linux Process Management, Storage & Systemd",
            objectives: "Inspect running processes, analyze system memory, configure background daemons with systemd, and create scheduled cronjobs.",
            commandToLearn: "ps aux | grep nginx, top, htop, systemctl status/start/enable, crontab -e",
            lab: "Write a systemd unit file for a custom Python web service and configure automated log rotation."
        },
        {
            week: 3,
            quarter: "Quarter 1 (Semester 3)",
            module: "Linux & Networking",
            title: "Bash Scripting & Text Wrangling (grep, sed, awk)",
            objectives: "Write automated Bash scripts with variables, conditionals, loops, functions, and powerful regex filters.",
            commandToLearn: "grep -E, sed -i 's/foo/bar/g', awk '{print $1, $9}', xargs, pipes |",
            lab: "Build a Bash server health check script that monitors disk, CPU, and memory, alerting if thresholds exceed 85%."
        },
        {
            week: 4,
            quarter: "Quarter 1 (Semester 3)",
            module: "Linux & Networking",
            title: "Computer Networking for DevOps (TCP/IP, DNS, Subnets)",
            objectives: "Understand the OSI and TCP/IP stack, IP addressing (IPv4/IPv6), CIDR notation, DNS resolution flow, and ports.",
            commandToLearn: "curl -Iv https://example.com, dig example.com, nslookup, ip addr, netstat -tulnp",
            lab: "Troubleshoot DNS resolution and analyze HTTP response headers, SSL/TLS certificates, and status codes."
        },
        {
            week: 5,
            quarter: "Quarter 1 (Semester 3)",
            module: "Linux & Networking",
            title: "SSH Protocol, Public Key Cryptography & Firewalls",
            objectives: "Configure secure remote server access with SSH keys, disable root password logins, and manage firewall rules.",
            commandToLearn: "ssh-keygen -t ed25519, ssh-copy-id, ufw status/allow 22, iptables -L",
            lab: "Generate an ED25519 keypair, configure ~/.ssh/config aliases, and lock down an Ubuntu server with UFW."
        },
        {
            week: 6,
            quarter: "Quarter 1 (Semester 3)",
            module: "Linux & Networking",
            title: "Reverse Proxies with Nginx & SSL Certificates",
            objectives: "Deploy and configure Nginx as a reverse proxy, load balancer, and secure with automated Let's Encrypt SSL/TLS certificates.",
            commandToLearn: "nginx -t, certbot --nginx -d domain.com, openssl s_client -connect",
            lab: "Configure Nginx to reverse proxy port 80/443 traffic to a Node.js backend running on port 3000 with gzip compression."
        },
        {
            week: 7,
            quarter: "Quarter 1 (Semester 3)",
            module: "Git & GitOps",
            title: "Git Foundations, Objects & Working Directory Flow",
            objectives: "Understand Git internal objects (blobs, trees, commits, tags), staging area, and local commit graphs.",
            commandToLearn: "git init, git add -p, git commit -m, git status, git log --oneline --graph",
            lab: "Inspect the .git folder, view objects with git cat-file -p, and practice staging partial line hunks."
        },
        {
            week: 8,
            quarter: "Quarter 1 (Semester 3)",
            module: "Git & GitOps",
            title: "Branching Strategies, Rebasing & Conflict Resolution",
            objectives: "Master feature branching, interactive rebasing to squash commits, fast-forward merges, and resolving merge conflicts.",
            commandToLearn: "git checkout -b feature, git rebase -i HEAD~3, git cherry-pick, git merge --no-ff",
            lab: "Simulate a merge conflict between two developer branches and resolve it cleanly using rebase."
        },
        {
            week: 9,
            quarter: "Quarter 1 (Semester 3)",
            module: "Git & GitOps",
            title: "Remote Collaboration, Pull Requests & Git Hooks",
            objectives: "Collaborate via GitHub/GitLab, configure branch protection rules, write conventional commit messages, and build pre-commit hooks.",
            commandToLearn: "git remote add, git fetch, git pull --rebase, git push origin, pre-commit run --all-files",
            lab: "Write a client-side Git pre-commit hook that prevents committing AWS secret keys or .env files."
        },
        {
            week: 10,
            quarter: "Quarter 1 (Semester 3)",
            module: "Git & GitOps",
            title: "GitOps Philosophy & Infrastructure Repositories",
            objectives: "Understand GitOps as an operational framework: Git as the single source of truth for all environment configurations.",
            commandToLearn: "git tag -a v1.0.0 -m 'Release', git diff main..staging",
            lab: "Design a mono-repo structure separating application source code from Kubernetes deployment manifests."
        },
        {
            week: 11,
            quarter: "Quarter 2 (Semester 3)",
            module: "Docker Containerization",
            title: "Docker Architecture, Daemon & Container Basics",
            objectives: "Understand how containers differ from virtual machines (shared kernel vs hypervisor). Running and managing containers.",
            commandToLearn: "docker run -d -p 8080:80 --name web nginx, docker ps -a, docker stop, docker rm",
            lab: "Run Nginx, Redis, and Postgres containers, inspecting their resource utilization with docker stats."
        },
        {
            week: 12,
            quarter: "Quarter 2 (Semester 3)",
            module: "Docker Containerization",
            title: "Writing Production Dockerfiles & Layer Caching",
            objectives: "Build custom container images using Dockerfile instructions (FROM, WORKDIR, COPY, RUN, EXPOSE, CMD, ENTRYPOINT).",
            commandToLearn: "docker build -t myapp:1.0 ., docker images, docker history myapp:1.0",
            lab: "Containerize a Node.js Express / Python Flask application, optimizing order of COPY commands for maximum layer caching."
        },
        {
            week: 13,
            quarter: "Quarter 2 (Semester 3)",
            module: "Docker Containerization",
            title: "Multi-Stage Docker Builds & Image Optimization",
            objectives: "Slash container image sizes from 1GB+ down to < 50MB using multi-stage compilation and minimal base images.",
            commandToLearn: "FROM golang:alpine AS builder, COPY --from=builder /app /app, docker image prune",
            lab: "Build a multi-stage Dockerfile for a React frontend, building the static assets with Node and serving them via Nginx Alpine."
        },
        {
            week: 14,
            quarter: "Quarter 2 (Semester 3)",
            module: "Docker Containerization",
            title: "Docker Volumes, Data Persistence & Bind Mounts",
            objectives: "Manage persistent data across container restarts using Docker named volumes, bind mounts, and tmpfs mounts.",
            commandToLearn: "docker volume create, docker run -v mydata:/var/lib/postgresql/data, docker volume inspect",
            lab: "Spin up a PostgreSQL container with a persistent named volume, insert mock records, delete container, and restore data on new container."
        },
        {
            week: 15,
            quarter: "Quarter 2 (Semester 3)",
            module: "Docker Containerization",
            title: "Docker Networking & Service Discovery",
            objectives: "Understand bridge, host, and overlay networks. Enable container-to-container communication using DNS service names.",
            commandToLearn: "docker network create mynet, docker run --network mynet, docker network inspect",
            lab: "Connect a web frontend container to a backend API container over a custom user-defined bridge network using hostname DNS."
        },
        {
            week: 16,
            quarter: "Quarter 2 (Semester 3)",
            module: "Docker Containerization",
            title: "Multi-Container Orchestration with Docker Compose",
            objectives: "Define and run multi-container applications with docker-compose.yml files, environment variables, and dependencies.",
            commandToLearn: "docker compose up -d, docker compose down, docker compose logs -f, docker compose ps",
            lab: "Create a 3-tier application stack with Docker Compose: React Frontend + Node.js Backend API + MongoDB Database."
        },
        {
            week: 17,
            quarter: "Quarter 2 (Semester 3)",
            module: "Docker Containerization",
            title: "Container Security, Non-Root Users & Trivy Scanning",
            objectives: "Harden container security: avoid root user execution, scan for CVE vulnerabilities, and enforce read-only filesystems.",
            commandToLearn: "USER appuser, trivy image myapp:latest, docker scan",
            lab: "Scan a public Docker image with Trivy, identify critical CVEs, and rewrite the Dockerfile to eliminate vulnerabilities."
        },
        {
            week: 18,
            quarter: "Quarter 2 (Semester 3)",
            module: "Docker Containerization",
            title: "Container Registries (Docker Hub & AWS ECR)",
            objectives: "Tag, push, and pull images from public Docker Hub and private cloud registries like AWS Elastic Container Registry (ECR).",
            commandToLearn: "docker tag myapp:latest user/myapp:1.0, docker login, docker push, aws ecr get-login-password",
            lab: "Create a private repository on Docker Hub / AWS ECR, configure automated image tagging, and push a signed container image."
        },
        {
            week: 19,
            quarter: "Quarter 2 (Semester 3)",
            module: "Kubernetes (K8s)",
            title: "Kubernetes Architecture & Core Primitives",
            objectives: "Understand K8s cluster architecture: Control Plane (API server, etcd, scheduler) and Worker Nodes (kubelet, kube-proxy).",
            commandToLearn: "kubectl cluster-info, kubectl get nodes, kubectl get pods -A, minikube start / k3s",
            lab: "Spin up a local Kubernetes cluster using Minikube or Kind, deploy your first single-container Pod, and inspect logs."
        },
        {
            week: 20,
            quarter: "Quarter 2 (Semester 3)",
            module: "Kubernetes (K8s)",
            title: "Declarative Deployments & ReplicaSets",
            objectives: "Manage desired application state using declarative YAML manifests. Implement scaling and automated self-healing.",
            commandToLearn: "kubectl apply -f deployment.yaml, kubectl scale deployment --replicas=5, kubectl rollout status",
            lab: "Deploy a stateless web app with 3 replicas, intentionally kill a Pod, and observe K8s automatically spin up a replacement Pod."
        },
        {
            week: 21,
            quarter: "Quarter 2 (Semester 3)",
            module: "Kubernetes (K8s)",
            title: "Zero-Downtime Rolling Updates & Rollbacks",
            objectives: "Update production container images seamlessly with RollingUpdate strategies without dropping a single active HTTP request.",
            commandToLearn: "kubectl set image deployment/webapp webapp=myapp:v2, kubectl rollout undo deployment/webapp",
            lab: "Trigger a rolling update from v1 to v2 while sending continuous HTTP traffic using a loop; verify 0 dropped requests."
        },
        {
            week: 22,
            quarter: "Quarter 2 (Semester 3)",
            module: "Kubernetes (K8s)",
            title: "Kubernetes Services (ClusterIP, NodePort, LoadBalancer)",
            objectives: "Expose internal Pods using stable networking endpoints. Load balance traffic across dynamic ephemeral Pod IPs.",
            commandToLearn: "kubectl expose deployment, kubectl get svc, kubectl port-forward svc/my-service 8080:80",
            lab: "Create a ClusterIP service for a backend API and test communication from a curl debug pod inside the cluster."
        },
        {
            week: 23,
            quarter: "Quarter 2 (Semester 3)",
            module: "Kubernetes (K8s)",
            title: "Kubernetes Ingress Controllers & Routing",
            objectives: "Route external HTTP/HTTPS traffic to internal services using Nginx Ingress Controller with path-based and host-based routing.",
            commandToLearn: "kubectl apply -f ingress.yaml, kubectl get ingress, curl -H 'Host: api.myapp.com'",
            lab: "Configure an Ingress resource directing `/api` to the backend service and `/` to the frontend web service."
        },
        {
            week: 24,
            quarter: "Quarter 2 (Semester 3)",
            module: "Kubernetes (K8s)",
            title: "ConfigMaps, Secrets & Environment Decoupling",
            objectives: "Separate application configuration and sensitive credentials from container images using ConfigMaps and K8s Secrets.",
            commandToLearn: "kubectl create configmap app-config, kubectl create secret generic db-creds, base64 -d",
            lab: "Inject database credentials into a Pod via environment variables sourced securely from a Kubernetes Secret."
        },
        {
            week: 25,
            quarter: "Quarter 2 (Semester 3)",
            module: "Kubernetes (K8s)",
            title: "Liveness, Readiness & Startup Health Probes",
            objectives: "Configure container health checks to prevent routing traffic to unready pods and automatically restart deadlocked containers.",
            commandToLearn: "livenessProbe (httpGet, periodSeconds), readinessProbe, initialDelaySeconds",
            lab: "Add readiness and liveness HTTP probes to a deployment YAML and simulate a slow-booting application."
        },
        {
            week: 26,
            quarter: "Quarter 2 (Semester 3)",
            module: "Kubernetes (K8s)",
            title: "Resource Requests, Limits & Horizontal Pod Autoscaler (HPA)",
            objectives: "Define CPU/Memory requests and limits. Configure HPA to dynamically scale Pod replicas under traffic spikes.",
            commandToLearn: "kubectl autoscale deployment myapp --min=2 --max=10 --cpu-percent=70, kubectl top pods",
            lab: "Simulate a traffic spike using Apache Bench (`ab -n 10000 -c 50`) and observe HPA automatically scaling replicas from 2 to 8."
        },
        {
            week: 27,
            quarter: "Quarter 2 (Semester 3)",
            module: "Kubernetes (K8s)",
            title: "PersistentVolumes, Claims & StatefulSets",
            objectives: "Manage stateful workloads (databases) in Kubernetes using PersistentVolumeClaims (PVC) and StatefulSets with stable network identities.",
            commandToLearn: "kubectl get pv, pvc, kubectl apply -f statefulset.yaml, storageClassName",
            lab: "Deploy a MySQL / Redis database using a StatefulSet backed by a dynamic local-path storage provisioner."
        },
        {
            week: 28,
            quarter: "Quarter 2 (Semester 3)",
            module: "Kubernetes (K8s)",
            title: "Package Management with Helm Charts",
            objectives: "Template, version, and deploy complex multi-service Kubernetes applications using Helm package manager.",
            commandToLearn: "helm repo add, helm install my-release bitnami/nginx, helm template, helm upgrade",
            lab: "Create a custom Helm chart for your microservice with values.yaml supporting dev, staging, and prod environments."
        },
        {
            week: 29,
            quarter: "Quarter 3 (Semester 4)",
            module: "AWS Cloud Infrastructure",
            title: "AWS Global Infrastructure, IAM & Cloud Security",
            objectives: "Understand AWS Regions, Availability Zones, Edge locations, and enforce least-privilege access using IAM Users, Groups, and Roles.",
            commandToLearn: "aws sts get-caller-identity, aws iam list-users, iam policy json definition",
            lab: "Create an IAM role with read-only S3 permissions and attach it to an EC2 instance without hardcoding access keys."
        },
        {
            week: 30,
            quarter: "Quarter 3 (Semester 4)",
            module: "AWS Cloud Infrastructure",
            title: "Amazon VPC Design, Subnetting & Security Groups",
            objectives: "Architect a custom Virtual Private Cloud (VPC) with public and private subnets, Internet Gateway, NAT Gateway, and route tables.",
            commandToLearn: "aws ec2 create-vpc --cidr-block 10.0.0.0/16, create-subnet, Security Groups vs NACLs",
            lab: "Build a multi-AZ VPC: host a public web server in a public subnet and a private database instance with no public IP."
        },
        {
            week: 31,
            quarter: "Quarter 3 (Semester 4)",
            module: "AWS Cloud Infrastructure",
            title: "Amazon EC2, Auto Scaling Groups & Elastic Load Balancer (ALB)",
            objectives: "Deploy elastic compute capacity that automatically scales up and down based on CPU load and health checks.",
            commandToLearn: "aws ec2 run-instances, Target Groups, Application Load Balancer, Launch Template",
            lab: "Set up an Application Load Balancer in front of an Auto Scaling Group across 2 AZs with zero downtime during instance replacement."
        },
        {
            week: 32,
            quarter: "Quarter 3 (Semester 4)",
            module: "AWS Cloud Infrastructure",
            title: "Amazon S3 Storage Classes & CloudFront CDN",
            objectives: "Store objects reliably in Amazon S3, configure lifecycle rules (Standard -> Glacier), and accelerate global delivery with CloudFront CDN.",
            commandToLearn: "aws s3 mb s3://my-bucket, aws s3 sync ./dist s3://my-bucket, CloudFront Invalidation",
            lab: "Host a static SPA (React app) on S3, configure CloudFront CDN with SSL certificate from AWS ACM, and test global latency."
        },
        {
            week: 33,
            quarter: "Quarter 3 (Semester 4)",
            module: "AWS Cloud Infrastructure",
            title: "Managed Databases: Amazon RDS (PostgreSQL) & DynamoDB",
            objectives: "Deploy production-grade managed relational databases with automated snapshots, Multi-AZ failover, and serverless NoSQL.",
            commandToLearn: "aws rds create-db-instance, Multi-AZ failover testing, DynamoDB partition keys",
            lab: "Deploy a Multi-AZ Amazon RDS PostgreSQL database in private subnets, connecting only through an EC2 bastion host."
        },
        {
            week: 34,
            quarter: "Quarter 3 (Semester 4)",
            module: "AWS Cloud Infrastructure",
            title: "Serverless Computing with AWS Lambda & API Gateway",
            objectives: "Build event-driven microservices that execute code without provisioning or managing servers, billing purely on execution time.",
            commandToLearn: "aws lambda create-function, API Gateway HTTP endpoints, CloudWatch log streams",
            lab: "Build a serverless image resizer: uploading an image to an S3 bucket triggers a Python Lambda function to generate a thumbnail."
        },
        {
            week: 35,
            quarter: "Quarter 3 (Semester 4)",
            module: "AWS Cloud Infrastructure",
            title: "Container Services on AWS (ECS Fargate & EKS)",
            objectives: "Compare Amazon ECS (Elastic Container Service) with AWS Fargate (serverless containers) and Amazon EKS (managed Kubernetes).",
            commandToLearn: "aws ecs create-cluster, Task Definition JSON, eksctl create cluster --name dev-cluster",
            lab: "Deploy a containerized microservice to AWS ECS using AWS Fargate with automated CPU scaling and CloudWatch logging."
        },
        {
            week: 36,
            quarter: "Quarter 3 (Semester 4)",
            module: "AWS Cloud Infrastructure",
            title: "AWS CloudWatch, Cost Management & Well-Architected Framework",
            objectives: "Configure CloudWatch Alarms, SNS notifications, AWS Budgets to prevent unexpected charges, and follow the 6 pillars.",
            commandToLearn: "aws cloudwatch put-metric-alarm, AWS Cost Explorer, Billing Alerts",
            lab: "Set up an AWS Billing Alarm sending an email notification via SNS if monthly spend exceeds $10."
        },
        {
            week: 37,
            quarter: "Quarter 4 (Semester 4)",
            module: "Infrastructure as Code (IaC)",
            title: "Terraform Fundamentals, HCL & Providers",
            objectives: "Understand declarative IaC vs imperative scripts. Initialize Terraform, declare AWS providers, and manage resources.",
            commandToLearn: "terraform init, terraform plan, terraform apply, terraform destroy, main.tf",
            lab: "Write Terraform code to provision an AWS S3 bucket, configure bucket encryption, and enforce public access blocks."
        },
        {
            week: 38,
            quarter: "Quarter 4 (Semester 4)",
            module: "Infrastructure as Code (IaC)",
            title: "Terraform State Management & Remote S3 Backend with DynamoDB",
            objectives: "Secure and share Terraform state in team environments using remote S3 storage and DynamoDB state locking to prevent concurrent writes.",
            commandToLearn: "terraform { backend \"s3\" {} }, terraform state list, terraform state show",
            lab: "Migrate local terraform.tfstate to an encrypted AWS S3 bucket with DynamoDB table state locking."
        },
        {
            week: 39,
            quarter: "Quarter 4 (Semester 4)",
            module: "Infrastructure as Code (IaC)",
            title: "Terraform Variables, Outputs & Dynamic Expressions",
            objectives: "Make infrastructure modular using input variables, locals, outputs, data sources, and count/for_each loops.",
            commandToLearn: "variables.tf, terraform.tfvars, outputs.tf, for_each, lookup()",
            lab: "Write parameterized Terraform code provisioning EC2 instances across multiple availability zones using for_each."
        },
        {
            week: 40,
            quarter: "Quarter 4 (Semester 4)",
            module: "Infrastructure as Code (IaC)",
            title: "Reusable Terraform Modules & Workspaces",
            objectives: "Package infrastructure patterns into clean reusable modules. Manage dev, staging, and prod environments with workspaces.",
            commandToLearn: "module \"vpc\" { source = \"./modules/vpc\" }, terraform workspace new staging",
            lab: "Build a reusable custom Terraform module for an entire VPC (subnets, route tables, internet gateway) and instantiate it twice."
        },
        {
            week: 41,
            quarter: "Quarter 4 (Semester 4)",
            module: "Infrastructure as Code (IaC)",
            title: "Ansible Configuration Management & Inventory",
            objectives: "Automate configuration and application deployments agentlessly over SSH using YAML Ansible Playbooks.",
            commandToLearn: "ansible all -m ping -i inventory.ini, ansible-playbook site.yml",
            lab: "Write an Ansible playbook that connects to 3 EC2 instances, updates apt packages, installs Docker, and adds user to docker group."
        },
        {
            week: 42,
            quarter: "Quarter 4 (Semester 4)",
            module: "Infrastructure as Code (IaC)",
            title: "Ansible Roles, Handlers & Secrets with Ansible Vault",
            objectives: "Structure production automation into modular Ansible Roles. Encrypt passwords and private keys using Ansible Vault.",
            commandToLearn: "ansible-galaxy init myrole, ansible-vault encrypt vars.yml, handlers: restart nginx",
            lab: "Build a complete Ansible role for deploying a hardened Nginx web server with automated SSL certificate renewal."
        },
        {
            week: 43,
            quarter: "Quarter 4 (Semester 4)",
            module: "CI/CD & GitOps",
            title: "GitHub Actions Foundations (Workflows, Events & Runners)",
            objectives: "Understand event-driven automation: triggers on push/pull_request, GitHub hosted runners, and workflow YAML syntax.",
            commandToLearn: "name: CI, on: [push, pull_request], jobs: build: runs-on: ubuntu-latest",
            lab: "Create a GitHub Actions workflow that automatically runs unit tests and linters whenever a pull request is opened."
        },
        {
            week: 44,
            quarter: "Quarter 4 (Semester 4)",
            module: "CI/CD & GitOps",
            title: "Building & Caching Docker Images in CI Pipelines",
            objectives: "Build, test, and push container images automatically to Docker Hub / Amazon ECR with layer caching for sub-minute builds.",
            commandToLearn: "docker/build-push-action@v5, docker/setup-buildx-action, cache-from: type=gha",
            lab: "Build a GitHub Actions workflow with GitHub Actions cache that builds and tags a Docker image with the git commit SHA."
        },
        {
            week: 45,
            quarter: "Quarter 4 (Semester 4)",
            module: "CI/CD & GitOps",
            title: "Automated Deployments with OIDC & AWS Credentials",
            objectives: "Deploy to AWS securely without storing long-lived AWS Access Keys in GitHub Secrets using OpenID Connect (OIDC).",
            commandToLearn: "aws-actions/configure-aws-credentials, permissions: id-token: write",
            lab: "Configure AWS IAM OIDC Identity Provider and assume an IAM role dynamically from GitHub Actions to deploy to S3."
        },
        {
            week: 46,
            quarter: "Quarter 4 (Semester 4)",
            module: "CI/CD & GitOps",
            title: "GitOps Continuous Deployment with ArgoCD",
            objectives: "Implement true declarative GitOps: ArgoCD runs inside Kubernetes, reconciling cluster state automatically against a Git repository.",
            commandToLearn: "argocd app create, argocd app sync, argocd app get, kubectl get application",
            lab: "Install ArgoCD on a Kubernetes cluster, configure an Application targeting your GitHub manifests, and observe auto-sync on git push."
        },
        {
            week: 47,
            quarter: "Quarter 4 (Semester 4)",
            module: "CI/CD & GitOps",
            title: "Advanced Deployment Strategies (Canary & Blue/Green)",
            objectives: "Deploy with zero blast radius: route 5% of traffic to a new canary version, monitor error rates, and promote automatically.",
            commandToLearn: "Argo Rollouts, Canary steps: setWeight 10, pause: {duration: 5m}, Blue-Green activeService",
            lab: "Deploy Argo Rollouts to perform an automated canary deployment that shifts 20% traffic and rolls back if HTTP 500s spike."
        },
        {
            week: 48,
            quarter: "Quarter 4 (Semester 4)",
            module: "CI/CD & GitOps",
            title: "Secrets Management with HashiCorp Vault / External Secrets",
            objectives: "Avoid plain-text Kubernetes secrets: sync secrets dynamically from AWS Secrets Manager using External Secrets Operator.",
            commandToLearn: "kubectl apply -f secretstore.yaml, ExternalSecret, Vault agent injector",
            lab: "Deploy the External Secrets Operator (ESO) in K8s to automatically sync database passwords from AWS Secrets Manager."
        },
        {
            week: 49,
            quarter: "Quarter 4 (Semester 4)",
            module: "Observability & SRE",
            title: "Prometheus Monitoring Architecture & PromQL Metrics",
            objectives: "Understand metric types (Counters, Gauges, Histograms, Summaries). Query cluster metrics using Prometheus Query Language (PromQL).",
            commandToLearn: "sum(rate(http_requests_total[5m])) by (status), histogram_quantile(0.99, ...)",
            lab: "Deploy kube-prometheus-stack using Helm and write PromQL queries calculating P99 API request latency and CPU saturation."
        },
        {
            week: 50,
            quarter: "Quarter 4 (Semester 4)",
            module: "Observability & SRE",
            title: "Grafana Dashboards & Centralized Alerting",
            objectives: "Visualize application and node metrics on Grafana dashboards. Configure AlertManager alerts to Slack / Discord / PagerDuty.",
            commandToLearn: "Grafana Panels, AlertManager routing rules, webhook notifications",
            lab: "Build an executive Kubernetes cluster dashboard in Grafana and configure an automated alert firing if memory exceeds 90%."
        },
        {
            week: 51,
            quarter: "Quarter 4 (Semester 4)",
            module: "Observability & SRE",
            title: "Centralized Logging with Grafana Loki & Promtail",
            objectives: "Aggregate container logs efficiently without high Elasticsearch indexing costs using Grafana Loki and LogQL.",
            commandToLearn: "{app=\"webapp\"} |= \"error\" | json | status >= 500, Promtail daemonset",
            lab: "Query and correlate production Kubernetes logs and Prometheus metrics in Grafana side-by-side using a single Trace ID."
        },
        {
            week: 52,
            quarter: "Quarter 4 (Semester 4)",
            module: "Observability & SRE",
            title: "SRE Principles, Error Budgets & Chaos Engineering",
            objectives: "Define SLAs, SLOs, SLIs, and Error Budgets. Run controlled chaos experiments (Chaos Mesh) to test cluster resilience.",
            commandToLearn: "SLI = Good Requests / Total Requests, Error Budget = 100% - SLO, Chaos Mesh pod-kill",
            lab: "Simulate a random network latency spike or kill random worker node pods to prove the cluster automatically self-heals."
        }
    ],

    // 100% Verified Authentic Resources (Real Working Links)
    resources: [
        {
            id: "res-1",
            category: "Linux & Networking",
            title: "Linux Journey (Interactive Free Linux Tutorials)",
            url: "https://linuxjourney.com/",
            provider: "LinuxJourney.com",
            type: "Interactive Learning",
            description: "Learn Linux command line, filesystem, permissions, processes, packages, and networking from scratch with clean interactive explanations.",
            isFree: true,
            featured: true
        },
        {
            id: "res-2",
            category: "Linux & Networking",
            title: "Ubuntu Server Official Documentation",
            url: "https://ubuntu.com/server/docs",
            provider: "Canonical",
            type: "Official Docs",
            description: "The authoritative production reference for configuring systemd services, SSH hardening, UFW firewall, and package management.",
            isFree: true,
            featured: false
        },
        {
            id: "res-3",
            category: "Version Control",
            title: "Pro Git Official Book (Full Free Book)",
            url: "https://git-scm.com/book/en/v2",
            provider: "Git SCM",
            type: "E-Book / Guide",
            description: "The complete, gold-standard reference written by Scott Chacon covering Git internals, branching, rebasing, and server hosting.",
            isFree: true,
            featured: true
        },
        {
            id: "res-4",
            category: "Docker & Containers",
            title: "Docker Official Get Started Documentation",
            url: "https://docs.docker.com/get-started/",
            provider: "Docker Inc.",
            type: "Official Docs",
            description: "Official guides on building container images, Dockerfile best practices, multi-stage builds, and Docker Compose.",
            isFree: true,
            featured: true
        },
        {
            id: "res-5",
            category: "Docker & Containers",
            title: "Play with Docker (Free In-Browser Terminal Sandbox)",
            url: "https://labs.play-with-docker.com/",
            provider: "Docker Labs",
            type: "Interactive Sandbox",
            description: "A free cloud-hosted Docker playground that gives you an in-browser Alpine Linux terminal to practice Docker commands without installing locally.",
            isFree: true,
            featured: true
        },
        {
            id: "res-6",
            category: "Kubernetes (K8s)",
            title: "Kubernetes Official Documentation & Interactive Tutorials",
            url: "https://kubernetes.io/docs/tutorials/",
            provider: "Cloud Native Computing Foundation (CNCF)",
            type: "Official Docs",
            description: "Official Kubernetes documentation detailing Pods, Deployments, Services, Ingress, PersistentVolumes, and cluster architecture.",
            isFree: true,
            featured: true
        },
        {
            id: "res-7",
            category: "Kubernetes (K8s)",
            title: "Killercoda Interactive Kubernetes & DevOps Scenarios",
            url: "https://killercoda.com/",
            provider: "Killercoda",
            type: "Interactive Sandbox",
            description: "Free in-browser interactive multi-node Kubernetes clusters and CKA/CKAD certification training scenarios.",
            isFree: true,
            featured: true
        },
        {
            id: "res-8",
            category: "Cloud Providers (AWS)",
            title: "AWS Free Tier & Official Architecture Center",
            url: "https://aws.amazon.com/architecture/",
            provider: "Amazon Web Services",
            type: "Cloud Architecture Reference",
            description: "Reference architectures, Well-Architected Framework whitepapers, and guides for designing multi-AZ resilient cloud systems.",
            isFree: true,
            featured: true
        },
        {
            id: "res-9",
            category: "Infrastructure as Code",
            title: "HashiCorp Terraform Official Tutorials",
            url: "https://developer.hashicorp.com/terraform/tutorials",
            provider: "HashiCorp",
            type: "Official Tutorials",
            description: "Step-by-step hands-on guides for writing HCL, provisioning AWS resources, managing remote state, and authoring modules.",
            isFree: true,
            featured: true
        },
        {
            id: "res-10",
            category: "CI/CD & GitOps",
            title: "GitHub Actions Official Documentation",
            url: "https://docs.github.com/en/actions",
            provider: "GitHub",
            type: "Official Docs",
            description: "Comprehensive documentation for building automated CI/CD workflows, using the GitHub Marketplace, caching, and secrets.",
            isFree: true,
            featured: true
        },
        {
            id: "res-11",
            category: "CI/CD & GitOps",
            title: "ArgoCD Official GitOps Documentation",
            url: "https://argo-cd.readthedocs.io/en/stable/",
            provider: "CNCF Argo Project",
            type: "Official Docs",
            description: "Declarative continuous deployment for Kubernetes. Architecture, core concepts, sync policies, and automated rollouts.",
            isFree: true,
            featured: false
        },
        {
            id: "res-12",
            category: "Observability & SRE",
            title: "Prometheus Monitoring Documentation",
            url: "https://prometheus.io/docs/introduction/overview/",
            provider: "Prometheus / CNCF",
            type: "Official Docs",
            description: "Guides on PromQL syntax, metric types, AlertManager configuration, and instrumenting application code with client libraries.",
            isFree: true,
            featured: true
        },
        {
            id: "res-13",
            category: "Observability & SRE",
            title: "Google SRE Books (Free Online Editions)",
            url: "https://sre.google/books/",
            provider: "Google SRE Team",
            type: "Free Book / Industry Standard",
            description: "Free complete online versions of 'Site Reliability Engineering' and 'The Site Reliability Workbook' detailing SLOs, SLIs, and incident management.",
            isFree: true,
            featured: true
        }
    ],

    // Real Hands-on Portfolio Projects for 2nd Year Students
    projects: [
        {
            id: "proj-1",
            title: "Automated Zero-Downtime Microservices on AWS EKS with Terraform & GitHub Actions",
            difficulty: "Advanced",
            badge: "Capstone Enterprise Project",
            techStack: ["AWS EKS", "Terraform", "Docker", "Kubernetes", "GitHub Actions", "Helm"],
            description: "Provision a multi-AZ AWS VPC and Amazon EKS cluster completely via Terraform. Build a Node.js & React microservice into optimized Docker images, store them in Amazon ECR, and execute automated RollingUpdate deployments with zero downtime via GitHub Actions.",
            deliverables: [
                "Terraform repository provisioning VPC, subnets, IGW, NAT, and EKS cluster with managed node groups.",
                "Multi-stage Dockerfile producing < 35MB production container images.",
                "Kubernetes manifests / Helm chart with Ingress, Service, HPA, and Liveness/Readiness probes.",
                "GitHub Actions CI/CD pipeline building, testing, scanning with Trivy, and deploying to EKS."
            ],
            resumeBullet: "Architected end-to-end GitOps CI/CD pipeline provisioning Amazon EKS cluster via Terraform, deploying microservices with automated zero-downtime rolling updates and HPA auto-scaling."
        },
        {
            id: "proj-2",
            title: "Full-Stack Observability Suite with Prometheus, Grafana & AlertManager",
            difficulty: "Intermediate",
            badge: "SRE & Monitoring Project",
            techStack: ["Prometheus", "Grafana", "AlertManager", "Node Exporter", "Docker Compose"],
            description: "Deploy a production-grade observability monitoring stack. Scrape system metrics from Linux servers and application metrics from a live REST API, visualize latency/error rates on Grafana dashboards, and route automated alerts to Slack/Discord.",
            deliverables: [
                "Prometheus configuration scraping Node Exporter and custom Python/Node.js /metrics endpoints.",
                "Grafana dashboard with P95/P99 latency heatmaps, CPU saturation, and request throughput gauges.",
                "AlertManager rules alerting via Discord/Slack webhooks when HTTP 5xx error rate exceeds 2%."
            ],
            resumeBullet: "Configured centralized Prometheus & Grafana monitoring stack tracking SLIs/SLOs, reducing Mean Time to Detection (MTTD) by 60% with automated AlertManager webhooks."
        },
        {
            id: "proj-3",
            title: "Serverless Event-Driven Image Processing Pipeline on AWS",
            difficulty: "Intermediate",
            badge: "Cloud Serverless Project",
            techStack: ["AWS Lambda", "Amazon S3", "Amazon SQS", "DynamoDB", "Python", "CloudWatch"],
            description: "Build an event-driven media processing architecture. User uploads trigger an S3 event notification sent to an SQS queue, invoking Python Lambda workers that resize images, extract metadata into DynamoDB, and notify users via SNS.",
            deliverables: [
                "S3 bucket with lifecycle policies and event notification triggers.",
                "Python Lambda worker with Pillow library packaging thumbnails and computing checksums.",
                "Amazon DynamoDB table storing image metadata with partition keys on UserID."
            ],
            resumeBullet: "Built resilient event-driven serverless image processing pipeline using AWS Lambda, S3, and SQS, achieving 100% serverless auto-scaling with zero idle compute costs."
        },
        {
            id: "proj-4",
            title: "Hardened Nginx Reverse Proxy & Automated SSL Renewal on Linux",
            difficulty: "Beginner to Intermediate",
            badge: "Systems & Security Project",
            techStack: ["Linux", "Nginx", "Bash", "Certbot / Let's Encrypt", "Systemd", "UFW"],
            description: "Deploy and secure an Ubuntu Linux production server. Set up Nginx as a reverse proxy with rate limiting, HTTP security headers, and an automated systemd timer renewing Let's Encrypt SSL/TLS certificates.",
            deliverables: [
                "Hardened SSH configuration (key authentication only, disabled root login).",
                "Nginx reverse proxy with gzip compression, caching, and rate limiting (limit_req_zone).",
                "Automated systemd timer running Certbot renewals weekly."
            ],
            resumeBullet: "Implemented secure Nginx reverse proxy architecture with automated SSL/TLS certificate rotation and strict UFW firewall policies on Ubuntu Linux servers."
        }
    ],

    // Simulated Terminal Commands & Interactive Challenges
    terminalChallenges: [
        {
            id: "cmd-1",
            title: "Check Running Docker Containers",
            hint: "Run `docker ps` to see currently active containers.",
            expectedCommand: "docker ps",
            output: `CONTAINER ID   IMAGE          COMMAND                  CREATED         STATUS         PORTS                  NAMES
a1b2c3d4e5f6   nginx:alpine   "/docker-entrypoint.…"   2 minutes ago   Up 2 minutes   0.0.0.0:80->80/tcp     web-frontend
9876543210ab   redis:7-alpine "docker-entrypoint.s…"   5 minutes ago   Up 5 minutes   0.0.0.0:6379->6379/tcp cache-service`
        },
        {
            id: "cmd-2",
            title: "Inspect Kubernetes Pods across All Namespaces",
            hint: "Run `kubectl get pods -A` or `kubectl get pods`.",
            expectedCommand: "kubectl get pods -A",
            output: `NAMESPACE     NAME                               READY   STATUS    RESTARTS   AGE
kube-system   coredns-5dd5756b68-7v8w9           1/1     Running   0          42d
kube-system   etcd-control-plane                 1/1     Running   0          42d
kube-system   kube-apiserver-control-plane       1/1     Running   0          42d
production    api-deployment-7b8994f796-2k7p9    1/1     Running   0          18m
production    api-deployment-7b8994f796-4m5n6    1/1     Running   0          18m
production    web-deployment-5c468499bf-8x9y0    1/1     Running   0          24m`
        },
        {
            id: "cmd-3",
            title: "Preview Terraform Infrastructure Changes",
            hint: "Run `terraform plan` to generate an execution plan.",
            expectedCommand: "terraform plan",
            output: `Terraform will perform the following actions:

  # aws_instance.web_server will be created
  + resource "aws_instance" "web_server" {
      + ami                          = "ami-0c55b159cbfafe1f0"
      + instance_type                = "t3.medium"
      + associate_public_ip_address = true
      + tags                         = {
          + "Environment" = "production"
          + "Name"        = "app-web-server"
        }
    }

Plan: 1 to add, 0 to change, 0 to destroy.`
        },
        {
            id: "cmd-4",
            title: "Test API Health Endpoint with cURL",
            hint: "Run `curl -I localhost:8080/health` or `curl localhost:8080/health`.",
            expectedCommand: "curl -I localhost:8080/health",
            output: `HTTP/1.1 200 OK
Server: nginx/1.25.4
Date: Mon, 26 Oct 2026 14:20:00 GMT
Content-Type: application/json; charset=utf-8
Content-Length: 48
Connection: keep-alive
X-Response-Time: 1.84ms

{"status":"UP","database":"connected","uptime_s":48201}`
        }
    ],

    // Real Technical & Scenario Interview Questions
    interviewQuestions: [
        {
            id: "cd-int-1",
            category: "Docker & Containers",
            difficulty: "Intermediate",
            role: "DevOps Engineer / SRE",
            companies: ["Amazon", "Google", "Microsoft", "TCS"],
            question: "What is the difference between a Docker Container and a Virtual Machine, and how do namespaces/cgroups make this possible?",
            answer: "**1. The Fundamental Architectural Difference:**\n• **Virtual Machines (VMs):** Each VM runs a full guest operating system on top of a hypervisor (Type 1 bare-metal or Type 2 hosted). This incurs high memory overhead (GBs), slow startup times (minutes), and duplicated OS kernels.\n• **Docker Containers:** Containers share the host Linux OS kernel. They package only the application binaries, libraries, and runtime dependencies, starting in milliseconds with minimal megabytes of overhead.\n\n**2. The Underlying Linux Kernel Technologies:**\n• **Namespaces (Isolation):** Provide isolated views of system resources:\n  - `pid` (Process IDs isolated from host)\n  - `net` (Isolated IP addresses, routing tables, and network interfaces)\n  - `mnt` (Isolated filesystem mount points)\n  - `ipc` (Inter-process communication)\n  - `uts` (Hostname and domain name)\n• **Control Groups (cgroups - Resource Metering):** Enforce hard limits and prioritize hardware consumption: capping CPU quotas, RAM limits (e.g. max 512MB), and disk I/O to prevent a single rogue container from crashing the host node.\n• **OverlayFS / UnionFS:** Copy-on-Write layered filesystem maximizing image sharing and storage efficiency.",
            tips: "Interviewers want to hear 'cgroups meter and limit resources' while 'namespaces provide isolation'. Mentioning both guarantees top marks.",
            rubric: [
                "Contrasted hypervisor/guest OS vs shared host kernel",
                "Named and explained Linux Namespaces for isolation",
                "Named and explained Linux cgroups for resource quotas",
                "Highlighted fast startup time and low memory footprint"
            ],
            keywords: ["namespaces", "cgroups", "kernel", "hypervisor", "isolation", "overhead", "overlayfs"]
        },
        {
            id: "cd-int-2",
            category: "Kubernetes (K8s)",
            difficulty: "Intermediate",
            role: "DevOps / Cloud Engineer",
            companies: ["Uber", "Flipkart", "Meta", "Infosys"],
            question: "How does a Kubernetes Service work under the hood to load balance traffic to dynamic Pod IPs?",
            answer: "**The Problem:** Pods are ephemeral and mortal. When a Pod crashes or rescales, it receives a new IP address, making direct IP communication unreliable.\n\n**How K8s Services Solve This Under the Hood:**\n1. **Virtual ClusterIP:** A Service receives a permanent, virtual IP (ClusterIP) within the cluster's CIDR range.\n2. **Labels & Selectors:** The Service uses a `selector: app=webapp` label query to discover matching Pods.\n3. **Endpoints / EndpointSlices:** The Kubernetes Endpoints controller continuously watches Pod health and maintains a live list of active Pod IP:Port targets.\n4. **kube-proxy & iptables / IPVS:** `kube-proxy` runs as a daemon on every worker node. Instead of proxying traffic itself (which would bottleneck CPU), it translates the Service Virtual IP into a random healthy Pod IP directly in the Linux kernel via **iptables** rules or high-performance **IPVS (IP Virtual Server)** hash tables.\n5. **Client Pod Request:** When Pod A calls `http://my-service:80`, Linux kernel netfilter intercepts the packet before it leaves the network interface and rewrites the destination IP to an active Pod B IP seamlessly.",
            tips: "Emphasize that modern K8s uses IPVS or iptables in kernel-space so traffic doesn't need to bounce through a user-space proxy.",
            rubric: [
                "Identified ephemeral Pod IP problem",
                "Explained Endpoints / EndpointSlices controller tracking live IPs",
                "Described kube-proxy updating Linux kernel iptables/IPVS",
                "Clarified that traffic load balancing occurs in kernel-space"
            ],
            keywords: ["kube-proxy", "iptables", "ipvs", "clusterip", "endpoints", "ephemeral", "selector"]
        },
        {
            id: "cd-int-3",
            category: "AWS Cloud & Architecture",
            difficulty: "Intermediate",
            companies: ["Amazon", "Deloitte", "Paytm", "Swiggy"],
            question: "Design a secure, highly-available 3-tier web application architecture on AWS.",
            answer: "**1. Network Foundation (Multi-AZ VPC):**\n• Custom VPC spread across 2 Availability Zones (e.g. `ap-south-1a` and `ap-south-1b`) for automatic fault tolerance.\n• 3 Subnet Tiers per AZ (Total 6 Subnets):\n  - **Tier 1 (Public Subnet):** Internet Gateway, Application Load Balancers (ALB), and NAT Gateways.\n  - **Tier 2 (Private App Subnet):** EC2 Auto Scaling Group running web/API containers in private subnets with NO public IPs.\n  - **Tier 3 (Private Data Subnet):** Amazon RDS Multi-AZ Database with zero direct internet access.\n\n**2. Traffic Flow & Security Groups:**\n• External users connect over HTTPS (port 443) to the Application Load Balancer in public subnets.\n• App Tier Security Group permits inbound traffic on port 8080 **strictly from the ALB Security Group**.\n• Database Tier Security Group permits inbound traffic on port 5432 **strictly from the App Tier Security Group**.\n• Outbound traffic from private instances (for package updates) flows through the public NAT Gateway.\n\n**3. High Availability & Data Durability:**\n• RDS Primary synchronously replicates transactions to a Standby replica in AZ 2 with automated DNS failover under 60 seconds.",
            tips: "Draw or describe the security group chaining: Database accepts traffic only from App, App only from Load Balancer.",
            rubric: [
                "Structured Multi-AZ VPC with Public, Private App, and Private DB subnets",
                "Chained Security Groups so DB only accepts traffic from App layer",
                "Positioned NAT Gateway in public subnet for outbound private egress",
                "Configured RDS Multi-AZ synchronous replication for disaster recovery"
            ],
            keywords: ["vpc", "multi-az", "public subnet", "private subnet", "security group chaining", "nat gateway", "rds multi-az"]
        },
        {
            id: "cd-int-4",
            category: "Infrastructure as Code",
            difficulty: "Intermediate",
            companies: ["Google", "Microsoft", "ThoughtWorks"],
            question: "What is Terraform State, why is remote state locking essential, and how do you handle state file corruption?",
            answer: "**1. What Terraform State is:**\nTerraform records the mapping between your declarative code (`.tf`) and actual cloud resources in a `terraform.tfstate` JSON file. It tracks metadata, resource dependencies, and private attributes needed for plan/apply updates.\n\n**2. Why Remote State Locking is Essential:**\nIf multiple developers or CI/CD pipelines run `terraform apply` concurrently:\n• Without locking: State race conditions overwrite changes, leading to duplicated resources, orphaned infrastructure, and corrupted state.\n• **The Industry Standard Solution:** Store state remotely in **Amazon S3** (encrypted with KMS, versioned) and enable state locking using **Amazon DynamoDB** (`LockID` attribute). When an apply begins, Terraform acquires a lease lock in DynamoDB; all other attempts are blocked until completion.\n\n**3. Recovering from State Discrepancies:**\n• Enable S3 Bucket Versioning to immediately revert to a previous working state snapshot if corruption occurs.\n• Use `terraform refresh` to reconcile cloud drift with local state.\n• Use `terraform state rm` or `terraform import` to fix misaligned resources without destroying live production assets.",
            tips: "Never keep state files in git repositories (they contain unencrypted database passwords and cloud secrets!). Always recommend remote S3 + DynamoDB.",
            rubric: [
                "Defined state mapping declarative code to cloud reality",
                "Articulated race condition risks of concurrent applies",
                "Outlined S3 bucket remote storage + DynamoDB state locking",
                "Highlighted security risk of committing state to Git"
            ],
            keywords: ["terraform state", "remote state", "dynamodb", "state locking", "s3 versioning", "drift", "race condition"]
        },
        {
            id: "cd-int-5",
            category: "CI/CD & GitOps",
            difficulty: "Advanced",
            companies: ["Netflix", "Spotify", "Amazon", "Flipkart"],
            question: "Compare Blue/Green Deployments, Canary Rollouts, and Rolling Updates. When should you choose each?",
            answer: "**1. Rolling Updates (Default in K8s):**\n• Incrementally replaces old Pods with new Pods one by one (`maxUnavailable: 0, maxSurge: 1`).\n• *Pros:* Zero extra infrastructure cost.\n• *Cons:* Both old and new versions run concurrently; requires backward-compatible database schemas; rollback takes time.\n\n**2. Blue/Green Deployments:**\n• Maintains two identical production environments: 'Blue' (live) and 'Green' (idle staging with new release).\n• After Green passes all smoke tests, the load balancer instantly switches 100% traffic from Blue to Green.\n• *Pros:* Instant rollback (switch load balancer back to Blue) and zero mixed-version runtime.\n• *Cons:* Doubles infrastructure compute cost during deployment window.\n\n**3. Canary Deployments (Argo Rollouts / Istio):**\n• Routes a small fraction of real user traffic (e.g., 5%) to the new version while 95% remains on stable.\n• Metrics (HTTP 5xx error rate, latency) are monitored continuously. If error rate stays below threshold, traffic increases to 25%, 50%, 100%.\n• *Pros:* Minimal blast radius if a critical bug exists.\n• *Cons:* Requires advanced service mesh (Istio) or ingress controller traffic splitting.",
            tips: "Emphasize database schema backward compatibility: regardless of strategy, application v1 and v2 must work with the same DB schema during transitions.",
            rubric: [
                "Contrasted Rolling Update, Blue/Green, and Canary mechanisms",
                "Analyzed infrastructure cost trade-offs",
                "Analyzed blast radius and instant rollback capabilities",
                "Emphasized database schema backward-compatibility requirement"
            ],
            keywords: ["blue green", "canary", "rolling update", "blast radius", "rollback", "traffic splitting", "argo rollouts"]
        }
    ]
};
