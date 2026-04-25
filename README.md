# Serverless API & Containerized Web App


[![AWS](https://img.shields.io/badge/AWS-ECS%20Fargate-FF9900?logo=amazon-aws)](https://aws.amazon.com/ecs/)
[![AWS](https://img.shields.io/badge/AWS-Lambda-FF9900?logo=amazon-aws)](https://aws.amazon.com/lambda/)
[![AWS](https://img.shields.io/badge/AWS-API%20Gateway-FF9900?logo=amazon-aws)](https://aws.amazon.com/api-gateway/)
[![IaC](https://img.shields.io/badge/IaC-CloudFormation-orange)](https://aws.amazon.com/cloudformation/)
[![Docker](https://img.shields.io/badge/Docker-Container-2496ED?logo=docker)](https://www.docker.com/)
[![Status](https://img.shields.io/badge/Status-Completed-brightgreen)]()

---

## Project Overview

This is a **production-grade, hybrid cloud-native application** that demonstrates modern AWS architecture patterns. It combines:
- A **containerized web application** running on **Amazon ECS Fargate**.
- A **serverless REST API** built with **Amazon API Gateway** and **AWS Lambda**.
- **Infrastructure as Code (IaC)** using **AWS CloudFormation**.
- **Observability and monitoring** with **Amazon CloudWatch** (logs, metrics, and a custom dashboard).

The web app displays real-time class information, technical mentor details, student feedback, and four detailed capstone projects. The serverless API receives JSON payloads, logs them to CloudWatch, and returns a unique submission ID.

> **Note:** This is a customized web application for the project, which may not be exactly the same as originally provided or envisioned.

---

## Key Features

- **Hybrid Architecture** – Containerized web tier + event-driven serverless API.
- **Infrastructure as Code** – Entire environment defined in `infrastructure.yml`.
- **Container Orchestration** – ECS Fargate runs an Nginx-based web app.
- **Serverless Backend** – Lambda function processes API requests with zero server management.
- **Real‑time Observability** – Custom CloudWatch dashboard tracks invocations, errors, and logs.
- **Professional UI** – Moringa‑branded HTML/CSS with Poppins font and responsive design.
- **End‑to‑End Logging** – API requests and Lambda execution are fully logged.

---

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web Browser   │────│   API Gateway   │────│     Lambda      │
│                 │    │   (REST API)    │    │   Function      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                           │                │
         │                           │                │
         ▼                           ▼                ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   ECS Fargate   │    │  CloudWatch     │    │  CloudWatch     │
│   (Web App)     │    │   Logs          │    │   Dashboard     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         ▲
         │
┌─────────────────┐
│   CloudFormation│
│   (IaC)         │
└─────────────────┘
```

---

## Project Structure

```
Serverless-API-Containerized-Web-App/
│
├── docs/                            # GitHub Pages static hosting
│   ├── index.html                   # Static web application for GitHub Pages
│   └── style.css                    # CSS styling for GitHub Pages
│
├── webapp/                          # Containerized web application
│   ├── Dockerfile                   # Nginx Alpine container config
│   ├── index.html                   # Moringa School professional webpage
│   └── style.css                    # CSS styling with brand colors
│
├── lambda-api/                      # Serverless backend
│   └── index.js                     # Lambda function (Node.js 20.x)
│
├── screenshots/                     # Capstone submission evidence
│   ├── 1-webapp.png                 # Web app running on ECS
│   ├── API-Test.png                 # API Gateway test response
│   └── Moringa-Capstone-Dashboard.png  # CloudWatch dashboard
│
├── infrastructure.yml               # CloudFormation template (ECS only)
├── .gitignore                       # Git ignore rules
└── README.md                        # Project documentation (this file)
```

---

## Prerequisites

- AWS Account with appropriate permissions
- AWS CLI configured
- Docker installed locally
- Node.js 20.x (for Lambda development)
- Git

---

## Deployment

### 1. Build and Push Docker Image

```bash
# Build the web app image
cd webapp
docker build -t moringa-webapp .

# Tag and push to ECR (replace with your account ID and region)
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com
docker tag moringa-webapp:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/moringa-webapp:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/moringa-webapp:latest
```

### 2. Deploy Infrastructure

```bash
# Deploy CloudFormation stack
aws cloudformation deploy \
  --template-file infrastructure.yml \
  --stack-name moringa-capstone \
  --parameter-overrides VpcId=<vpc-id> Subnet1=<subnet1> Subnet2=<subnet2> \
  --capabilities CAPABILITY_IAM
```

### 3. Deploy Lambda Function

```bash
# Create Lambda function (or use SAM/CloudFormation)
aws lambda create-function \
  --function-name moringa-api \
  --runtime nodejs20.x \
  --role arn:aws:iam::<account-id>:role/lambda-execution-role \
  --handler index.handler \
  --zip-file fileb://lambda-api/index.zip
```

### 4. Create API Gateway

```bash
# Create REST API and integrate with Lambda
aws apigateway create-rest-api --name moringa-api
# ... (additional API Gateway setup commands)
```

---

## Usage

### Web Application

Access the web app at the ECS service URL (from CloudFormation outputs).

### API Usage

**Endpoint:** `POST /submit`

**Example Request:**
```bash
curl -X POST https://your-api-id.execute-api.us-east-1.amazonaws.com/prod/submit \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "feedback": "Great course!"}'
```

**Example Response:**
```json
{
  "success": true,
  "message": "Data successfully received and logged!",
  "submissionId": "AWS-1640995200000-abc123",
  "timestamp": "2023-12-31T12:00:00.000Z",
  "classInfo": {
    "className": "AWS DevOps Course",
    "totalStudents": 22,
    "currentWeek": 6,
    "mentor": "Nahashon Kimani",
    "mentorRating": 5.0
  },
  "receivedData": {
    "name": "John Doe",
    "feedback": "Great course!"
  }
}
```

---

## GitHub Pages Demo

The web application is also hosted on **GitHub Pages** for easy demonstration and preview:

**Live Demo:** [https://edensel.github.io/Serverless-API-Containerized-Web-App/](https://your-username.github.io/Serverless-API-Containerized-Web-App/)


---

## Monitoring

- **CloudWatch Logs:** All API requests and Lambda executions are logged.
- **CloudWatch Dashboard:** Custom dashboard for metrics and alerts.
- **ECS Monitoring:** Service health, CPU/memory usage.

---

## Screenshots

### Web App on ECS
![Web App on ECS](screenshots/1-webapp.png)

*Screenshot showing the webpage deployed and running on Amazon ECS Fargate, displaying course information, mentor details, and capstone project descriptions.*

### Web App Running
![Web App Running](screenshots/webapp-running.png)

*Live view of the containerized web application running in the browser, showcasing the professional UI with Moringa School branding and responsive design.*

### API Gateway Test
![API Gateway Test](screenshots/API-Test.png)

*API Gateway test console demonstrating a successful POST request to the /submit endpoint, showing the JSON response with submission ID and class information.*

### CloudWatch Dashboard
![CloudWatch Dashboard](screenshots/Moringa-Capstone-Dashboard.png)

*Custom CloudWatch dashboard displaying key metrics for the hybrid application, including Lambda function invocations, API Gateway latency, ECS service health, and error rates.*

---
