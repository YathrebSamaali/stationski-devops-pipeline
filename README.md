# StationSKI — End-to-End DevOps Pipeline

**StationSKI** is a Ski Station Management REST API paired with an end-to-end **CI/CD, Infrastructure as Code, containerization, Kubernetes orchestration, and observability pipeline**. It covers the full software delivery lifecycle from source control and automated quality gates to cloud-native deployment on AWS EKS.

---

## Table of Contents

- [Project Overview](#project-overview)
- [CI/CD Pipeline Screenshot](#cicd-pipeline-screenshot)
- [Core Domain & API Endpoints](#core-domain--api-endpoints)
- [Infrastructure & Tooling Stack](#infrastructure--tooling-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)

---

## Project Overview

StationSKI models the operations of a ski resort—managing skiers, ski instructors, slopes (*pistes*), courses, weekly registrations, and seasonal subscriptions—while demonstrating production-grade DevOps automation:

- **Automated CI/CD (`Jenkinsfile`)**: Multi-stage pipeline covering source checkout, build, unit testing, static analysis, artifact publishing, containerization, and cloud deployment.
- **Code Quality & Artifact Management**: Automated code inspection with **SonarQube** and versioned artifact storage in **Nexus**.
- **Containerization & Orchestration**: Container packaging via **Docker** and highly available deployment on **Kubernetes** (`deployment.yaml`, `service.yaml`) with rolling updates and NodePort exposure (`30000`).
- **Infrastructure as Code**: Reproducible **AWS EKS** cluster, VPC networking, security groups, and auto-scaling node groups provisioned with **Terraform**.
- **Observability**: Continuous metrics scraping and dashboard verification with **Prometheus** and **Grafana**.

---

## CI/CD Pipeline Screenshot

![Jenkins Pipeline](screenshots/pipeline.png)

---

## Core Domain & API Endpoints

All endpoints are served under `/stationSki` (as well as `/`) with an interactive **OpenAPI Explorer** available at `/` and `/v3/api-docs`.

| Resource | Base Path | Key Capabilities |
| --- | --- | --- |
| **Courses** | `/stationSki/course` | Create, retrieve, update, and list ski/snowboard courses (`INDIVIDUAL`, `COLLECTIVE_CHILDREN`, `COLLECTIVE_ADULT`) |
| **Instructors** | `/stationSki/instructor` | Manage instructors and assign them to courses |
| **Pistes** | `/stationSki/piste` | Manage resort slopes by difficulty color (`GREEN`, `BLUE`, `RED`, `BLACK`), length, and slope |
| **Skiers** | `/stationSki/skier` | Register skiers, assign pistes/subscriptions, and filter by subscription type |
| **Registrations** | `/stationSki/registration` | Enroll skiers into weekly courses with age/capacity validation (max 6 per collective course/week) and instructor week tracking |
| **Subscriptions** | `/stationSki/subscription` | Create (`ANNUAL`, `SEMESTRIEL`, `MONTHLY` auto-end-date calculation), update, and query subscriptions by type or date range |

---

## Infrastructure & Tooling Stack

- **Runtime (AI Studio Preview)**: Node.js 22, TypeScript, Express.js, OpenAPI 3.0 Explorer
- **Original Backend Stack**: Spring Boot 2.7, Spring Data JPA, MySQL, Swagger / Springdoc OpenAPI
- **CI/CD & Quality**: Jenkins, Maven, JUnit / Mockito, SonarQube, Nexus
- **Containers & Orchestration**: Docker, Kubernetes (`Deployment` with 2 replicas, `NodePort` Service)
- **Cloud & IaC**: Terraform, AWS VPC, Security Groups, Amazon EKS (`1.30`)
- **Monitoring**: Prometheus, Grafana

---

## Getting Started

### Prerequisites

- **Node.js 22+** and **npm**

### Run Locally

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables** (optional — defaults are preconfigured)

   ```bash
   cp .env.example .env
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   The server starts on `http://0.0.0.0:3000`. Open `http://localhost:3000` in your browser to explore and test every endpoint in the interactive OpenAPI UI.

4. **Type-check & build for production**

   ```bash
   npm run lint
   npm run build
   npm start
   ```

---

## Project Structure

```text
├── src/
│   ├── server.ts               # Express entry point (port 3000, /stationSki & / routes)
│   ├── openapi.ts              # OpenAPI 3.0 spec & interactive API Explorer UI
│   ├── store.ts                # In-memory domain store & business logic
│   ├── types.ts                # Domain enums and TypeScript interfaces
│   └── routes/                 # REST controllers (course, instructor, piste, registration, skier, subscription)
├── terraform/                  # AWS EKS infrastructure (VPC, security groups, cluster, node group)
├── screenshots/
│   └── pipeline.png            # Jenkins CI/CD pipeline execution screenshot
├── Dockerfile                  # Container build definition
├── Jenkinsfile                 # End-to-end CI/CD pipeline definition
├── deployment.yaml             # Kubernetes Deployment manifest
├── service.yaml                # Kubernetes NodePort Service manifest
├── .env.example                # Environment variable template
├── package.json                # Node.js scripts and dependencies
└── tsconfig.json               # TypeScript compiler configuration
```
