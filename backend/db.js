require("dotenv").config();
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");

// Credentials come from the default AWS chain (env vars, ~/.aws/credentials, IAM role).
const client = new DynamoDBClient({
  region: process.env.AWS_REGION || "us-east-1",
  ...(process.env.DYNAMODB_ENDPOINT && { endpoint: process.env.DYNAMODB_ENDPOINT }),
});

module.exports = {
  doc: DynamoDBDocumentClient.from(client),
  client,
  TABLE: process.env.TABLE_NAME || "Notes",
};
