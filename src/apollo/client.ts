import { ApolloClient, InMemoryCache, HttpLink, split } from '@apollo/client/core'
import { GraphQLWsLink } from '@apollo/client/link/subscriptions'
import { createClient } from 'graphql-ws'
import { getMainDefinition } from '@apollo/client/utilities'

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_HASURA_HTTP,
  headers: {
    'x-hasura-role': import.meta.env.VITE_HASURA_ROLE,
    'x-hasura-admin-secret': import.meta.env.VITE_HASURA_ADMIN_SECRET,
  },
})

// Optional (for subscriptions)
const wsLink = new GraphQLWsLink(
  createClient({
    url: import.meta.env.VITE_HASURA_WS,
    connectionParams: async () => ({
      headers: {
        'x-hasura-role': import.meta.env.VITE_HASURA_ROLE,
        'x-hasura-admin-secret': import.meta.env.VITE_HASURA_ADMIN_SECRET, // only for testing, not for production
      },
    }),
  }),
)

const link = split(
  ({ query }) => {
    const def = getMainDefinition(query)
    
    // This evaluates to true ONLY if the operation string keyword was "subscription"
    return def.kind === 'OperationDefinition' && def.operation === 'subscription'
  },
  wsLink,   // Used automatically if the return value above is TRUE
  httpLink, // Used automatically if the return value above is FALSE
)

// initialize Apollo Client with the combined link and cache
export const apolloClient = new ApolloClient({
  link,
  cache: new InMemoryCache(),
})