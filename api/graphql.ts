import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createSchema, createYoga } from 'graphql-yoga';
import { createResolvers } from '../server/dist/resolvers.js';
import { store } from '../server/dist/store.js';

const typeDefs = readFileSync(
  resolve(process.cwd(), 'shared/schema.graphql'),
  'utf8',
);

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers: createResolvers(store) }),
  graphqlEndpoint: '/api/graphql',
});

export default yoga;
