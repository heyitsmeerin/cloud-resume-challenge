variable "aws_region" {
  description = "AWS region to deploy backend resources"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Prefix used to name AWS resources"
  type        = string
  default     = "erin-portfolio"
}

variable "table_name" {
  description = "DynamoDB table name for storing visitor counts"
  type        = string
  default     = "erin-portfolio-visitor-count"
}

variable "allowed_origins" {
  description = "CORS origins allowed to invoke the visitor API"
  type        = list(string)
  default = [
    "https://erinsobers.com",
    "https://www.erinsobers.com",
  ]
}
