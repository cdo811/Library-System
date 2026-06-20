# Full-Stack Infrastructure Skeleton

This skeleton contains a containerized Java Spring Boot backend, a Next.js (App Router) frontend, a PostgreSQL database, Apache Kafka (with Zookeeper), a Web-based Kafka UI, Elasticsearch, and Kibana.

## Project Structure

```text
├── .devcontainer/            # Visual Studio Code Devcontainer configurations
│   └── devcontainer.json
├── backend/                  # Java 21 Spring Boot Backend
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/...
├── frontend/                 # Next.js Frontend
│   ├── Dockerfile
│   ├── package.json
│   └── app/...
├── docker-compose.yml        # Orchestration configurations for all services
└── README.md
```

## Services & Ports

| Service | Port | Description | URL / Interface |
|---|---|---|---|
| **Next.js Frontend** | `3000` | UI Dashboard for Stack Status | [http://localhost:3000](http://localhost:3000) |
| **Spring Boot Backend**| `8080` | REST API with connection testing | [http://localhost:8080/api/health](http://localhost:8080/api/health) |
| **Kafka UI** | `8090` | Web dashboard for Kafka topics & consumer lag | [http://localhost:8090](http://localhost:8090) |
| **PostgreSQL DB** | `5432` | Relational database engine | `localhost:5432` |
| **Elasticsearch** | `9200` | Analytics and indexing engine | [http://localhost:9200](http://localhost:9200) |
| **Kibana** | `5601` | Visualization Dashboard for Elasticsearch | [http://localhost:5601](http://localhost:5601) |
| **Apache Kafka** | `9092` | Event-streaming broker | `localhost:9092` |
| **Zookeeper** | `2181` | Service coordination for Kafka | `localhost:2181` |

## Quick Start

### 1. Requirements
Ensure you have the following installed:
- [Docker & Docker Compose](https://www.docker.com/products/docker-desktop)
- VS Code (optional, if using Devcontainers)

### 2. Startup Containers
Spin up the entire stack by executing:
```bash
docker compose up --build
```
Wait a minute or two for all services to spin up and report healthy.

### 3. Open Services
- Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the Next.js status dashboard showing live integration connections.
- Open **[http://localhost:8090](http://localhost:8090)** to view the Kafka UI dashboard, monitor topics, configure schemas, and inspect consumer group lag.
- Open **[http://localhost:5601](http://localhost:5601)** to access Kibana.
- Send a request to `http://localhost:8080/api/health` to view the raw JSON health response.

## Development with Devcontainers
1. Open this repository folder in VS Code.
2. If prompted, click **Reopen in Container** (or open Command Palette `Ctrl+Shift+P` and select `Dev Containers: Reopen in Container`).
3. VS Code will spin up the environment with Java 21 development tooling preinstalled and extension integrations ready.
