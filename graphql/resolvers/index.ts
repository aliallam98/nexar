import { mergeResolvers } from "@graphql-tools/merge";

export const mergedResolvers = mergeResolvers([
  {
    Query: {
      health: () => "GraphQL server is running",
    },
  },
]);
