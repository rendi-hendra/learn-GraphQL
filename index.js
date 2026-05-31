const express = require("express");
const { buildSchema } = require("graphql");
const { createHandler } = require("graphql-http/lib/use/express");

const schema = buildSchema(`
  type Query {
    name: String,
    email: String
  }
`);

const root = {
  name() {
    return "Rendi Hendra";
  },
  email() {
    return "rendi@example.com";
  },
};

const app = express();

app.all(
  "/graphql",
  createHandler({
    schema: schema,
    rootValue: root,
  }),
);

app.listen(3000);
console.log("Running a GraphQL API server at http://localhost:3000/graphql");
