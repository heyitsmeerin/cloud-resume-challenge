output "visitor_api_endpoint" {
  description = "Invoke URL for the visitor counter POST endpoint"
  value       = "${aws_apigatewayv2_api.visitor_api.api_endpoint}/visit"
}

output "dynamodb_table_name" {
  description = "Name of the DynamoDB visitor count table"
  value       = aws_dynamodb_table.visitor_count.name
}

output "lambda_function_name" {
  description = "Name of the visitor counter Lambda function"
  value       = aws_lambda_function.visitor_counter.function_name
}
