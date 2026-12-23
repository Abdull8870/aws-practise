const { CreateTableCommand } = require("@aws-sdk/client-dynamodb");
const { client, TABLE } = require("./db");

client
  .send(
    new CreateTableCommand({
      TableName: TABLE,
      AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
      KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
      BillingMode: "PAY_PER_REQUEST",
    })
  )
  .then(() => console.log(`Table "${TABLE}" created`))
  .catch((e) => console.error(e.name === "ResourceInUseException" ? "Table already exists" : e));
