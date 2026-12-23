# Erin Sobers — AWS Cloud Resume Challenge

My personal portfolio site built for the [AWS Cloud Resume Challenge](https://cloudresumechallenge.dev/docs/the-challenge/aws/), hosted at **[erinsobers.com](https://erinsobers.com)**.

It combines a minimal static frontend with a serverless visitor-counter API provisioned entirely through **Terraform** and tested/deployed via **GitHub Actions**.

## Architecture

```mermaid
flowchart LR
    User([Visitor Browser]) -->|HTTPS| CF[Amazon CloudFront]
    CF --> S3[(Amazon S3\nStatic Site)]
    User -->|POST /visit| APIGW[API Gateway\nHTTP API]
    APIGW --> Lambda[AWS Lambda\nPython 3.12]
    Lambda -->|Atomic ADD| DDB[(Amazon DynamoDB\nPay-Per-Request)]
    Lambda -.-> Logs[CloudWatch Logs]
```

## Tech Stack

- **Frontend:** HTML, CSS, vanilla JavaScript (dark/light theme toggle, photo lightbox, tabbed SPA navigation)
- **Hosting & CDN:** Amazon S3, Amazon CloudFront, HTTPS/TLS custom domain (`erinsobers.com`)
- **Backend API:** AWS API Gateway (HTTP API), AWS Lambda (Python 3.12, `boto3`), Amazon DynamoDB (atomic `ADD` updates)
- **Security:** Least-privilege IAM role scoped strictly to `dynamodb:UpdateItem` on the counter table, strict CORS origins, API throttling
- **IaC & CI/CD:** Terraform, `pytest`, GitHub Actions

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
│   └── outputs.tf              # Live API endpoint & resource names
└── .github/workflows/
    ├── backend-ci.yml          # Runs pytest + terraform validate on push/PR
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

Terraform outputs a `visitor_api_endpoint` URL (`https://...execute-api.../visit`). Copy that URL into `script.js` to switch the live site counter to your AWS backend.

## CI/CD Setup (GitHub Secrets)

Add these repository secrets under **Settings → Secrets and variables → Actions** to enable automatic frontend deploys:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION` (e.g. `us-east-1`)
- `S3_BUCKET_NAME`
- `CLOUDFRONT_DISTRIBUTION_ID`
