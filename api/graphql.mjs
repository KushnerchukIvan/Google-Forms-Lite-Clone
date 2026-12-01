import { readFileSync } from 'node:fs';
import { createSchema, createYoga } from 'graphql-yoga';
import { createResolvers } from '../server/dist/resolvers.js';
import { store } from '../server/dist/store.js';

const typeDefs = readFileSync(
  new URL('../shared/schema.graphql', import.meta.url),
  'utf8',
);

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers: createResolvers(store) }),
  graphqlEndpoint: '/api/graphql',
});

export default yoga;
