"""Unit tests for the visitor counter Lambda handler."""

import json
import sys
from decimal import Decimal
from pathlib import Path
from unittest.mock import MagicMock, patch

from botocore.exceptions import ClientError

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import visitor_counter


def test_lambda_handler_increments_and_returns_count():
    mock_table = MagicMock()
    mock_table.update_item.return_value = {"Attributes": {"visits": Decimal("42")}}

    with patch.object(visitor_counter, "_get_table", return_value=mock_table):
        response = visitor_counter.lambda_handler({}, None)

    assert response["statusCode"] == 200
    assert json.loads(response["body"]) == {"count": 42}
    assert response["headers"]["Access-Control-Allow-Origin"] == visitor_counter.ALLOWED_ORIGIN

    mock_table.update_item.assert_called_once_with(
        Key={"id": visitor_counter.COUNTER_ID},
        UpdateExpression="ADD visits :inc",
        ExpressionAttributeValues={":inc": 1},
        ReturnValues="UPDATED_NEW",
    )


def test_lambda_handler_handles_dynamodb_error():
    mock_table = MagicMock()
    mock_table.update_item.side_effect = ClientError(
        {"Error": {"Code": "InternalServerError", "Message": "boom"}},
        "UpdateItem",
    )

    with patch.object(visitor_counter, "_get_table", return_value=mock_table):
        response = visitor_counter.lambda_handler({}, None)

    assert response["statusCode"] == 500
    assert "error" in json.loads(response["body"])
