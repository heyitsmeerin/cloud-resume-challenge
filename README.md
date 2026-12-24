# AWS Cloud Resume Challenge

![Backend CI](https://github.com/heyitsmeerin/cloud-resume-challenge/actions/workflows/backend-ci.yml/badge.svg)
![Frontend Deploy](https://github.com/heyitsmeerin/cloud-resume-challenge/actions/workflows/frontend-deploy.yml/badge.svg)

My personal portfolio site built for the [AWS Cloud Resume Challenge](https://cloudresumechallenge.dev/docs/the-challenge/aws/), hosted live at **[erinsobers.com](https://erinsobers.com)**.

It combines a minimal static frontend with a serverless visitor-counter API provisioned entirely through **Terraform**, tested with **pytest**, and automatically validated and deployed via **GitHub Actions**.

## Architecture

```mermaid
flowchart LR
    User(["Visitor Browser"]) -->|HTTPS| CF["Amazon CloudFront"]
    CF -->|OAC| S3[("Amazon S3 Static Site")]
    User -->|POST /visit| APIGW["API Gateway HTTP API"]
    APIGW --> Lambda["AWS Lambda (Python 3.12)"]
    Lambda -->|Atomic ADD| DDB[("Amazon DynamoDB")]
    Lambda -.-> Logs["CloudWatch Logs"]
```

## Key Engineering Decisions

- **Concurrency-safe counter:** Uses DynamoDB's atomic `ADD` update expression (`update_item`) instead of read-modify-write so simultaneous visitors never overwrite each other's counts.
- **Least-privilege security:** Lambda's IAM execution role is scoped strictly to `dynamodb:UpdateItem` on the single counter table ARN (plus CloudWatch Logs), and API Gateway enforces CORS for `erinsobers.com` with rate throttling (`10 req/s`, burst `20`).
- **Private S3 + automated deploys:** CloudFront serves static assets over HTTPS while S3 stays private; pushing to `main` automatically syncs changed files to S3 and invalidates the CloudFront cache.
- **Reproducible infrastructure:** All backend resources (DynamoDB, IAM, Lambda packaging, API Gateway) are declared in Terraform with a committed `.terraform.lock.hcl` provider lock file.

## Tech Stack

- **Frontend:** HTML, CSS, vanilla JavaScript (dark/light theme toggle, photo lightbox, tabbed SPA navigation)
- **Hosting & CDN:** Amazon S3, Amazon CloudFront, HTTPS/TLS custom domain (`erinsobers.com`)
- **Backend API:** AWS API Gateway (HTTP API), AWS Lambda (Python 3.12, `boto3`), Amazon DynamoDB (`PAY_PER_REQUEST`)
- **IaC, Testing & CI/CD:** Terraform, `pytest`, GitHub Actions

## Repository Structure

```text
.
├── index.html                  # Portfolio UI
├── style.css                   # Styling & dark/light theme tokens
├── script.js                   # Navigation, theme toggle, gallery & visitor counter fetch
├── Pictures/                   # Photography album assets
├── backend/
│   ├── visitor_counter.py      # Python Lambda handler
│   └── tests/
│       └── test_visitor_counter.py  # pytest unit tests (mocked DynamoDB)
├── terraform/
│   ├── main.tf                 # DynamoDB, IAM, Lambda, API Gateway
│   ├── variables.tf            # Configurable inputs
│   ├── outputs.tf              # Live API endpoint & resource names
│   └── .terraform.lock.hcl     # Locked Terraform provider versions
└── .github/workflows/
    ├── backend-ci.yml          # Runs pytest + terraform fmt/validate on push & PR
    └── frontend-deploy.yml     # Syncs frontend to S3 & invalidates CloudFront
```

## Local Testing

Run the Lambda unit tests without needing AWS credentials:

```bash
pip install pytest boto3
pytest backend/tests -v
```

## Deploying the Backend (Terraform)

Prerequisite: AWS CLI configured (`aws configure`) and Terraform >= 1.5 installed.

```bash
cd terraform
terraform init
terraform plan
terraform apply
```

Terraform outputs `visitor_api_endpoint` (`https://...execute-api.../visit`), which `script.js` calls via `POST` to increment and display the visit count.

## CI/CD Setup (GitHub Secrets)

Repository secrets configured under **Settings → Secrets and variables → Actions** for automatic frontend deploys:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION` (`us-east-1`)
- `S3_BUCKET_NAME`
- `CLOUDFRONT_DISTRIBUTION_ID`
