"""AWS Lambda handler for the portfolio visitor counter.

Atomically increments a counter item in DynamoDB and returns the updated
visit count as JSON with CORS headers.
"""

import json
import os
from typing import Any

import boto3
from botocore.exceptions import ClientError

TABLE_NAME = os.environ.get("TABLE_NAME", "portfolio-visitor-count")
COUNTER_ID = os.environ.get("COUNTER_ID", "site-visits")
ALLOWED_ORIGIN = os.environ.get("ALLOWED_ORIGIN", "https://erinsobers.com")

_dynamodb = None


def _get_table():
    global _dynamodb
    if _dynamodb is None:
        _dynamodb = boto3.resource("dynamodb")
    return _dynamodb.Table(TABLE_NAME)


def _response(status_code: int, body: dict[str, Any]) -> dict[str, Any]:
    return {
        "statusCode": status_code,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
        },
        "body": json.dumps(body),
    }


def lambda_handler(event: dict[str, Any], context: Any) -> dict[str, Any]:
    """Increment and return the visitor count."""
    try:
        table = _get_table()
        result = table.update_item(
            Key={"id": COUNTER_ID},
            UpdateExpression="ADD visits :inc",
            ExpressionAttributeValues={":inc": 1},
            ReturnValues="UPDATED_NEW",
        )
        visits = int(result["Attributes"]["visits"])
        return _response(200, {"count": visits})
    except ClientError as exc:
        print(f"DynamoDB error: {exc}")
        return _response(500, {"error": "Failed to update visitor count"})
    except Exception as exc:
        print(f"Unexpected error: {exc}")
        return _response(500, {"error": "Internal server error"})
