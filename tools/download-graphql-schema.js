require('dotenv').config();
const IoClient = require('@tamm/io-client').default;
const { getIntrospectionQuery } = require('graphql');
const gql = require('graphql-tag');
const fs = require('fs');

const { env } = process;

const SCHEMA_FILE = 'graphql/schema.json';
const isForced = process.argv.includes('--force');

/**
 * Downloads GraphQL Schema
 * @returns {Promise}
 */
async function copy() {
  if (!isForced && fs.existsSync(SCHEMA_FILE)) {
    const existingStats = fs.statSync(SCHEMA_FILE);
    // Cache for 1 hour
    if (Date.now() - existingStats.mtimeMs < 60 * 60 * 1000) {
      return;
    }
  }

  const apolloUrl = env.IO_API_URL;
  const apiGatewayKey = env.API_KEY;
  const apiHeader = env.API_HEADER;
  const ioClient = IoClient({
    logger: console,
    host: apolloUrl,
    headers: {
      [apiHeader]: apiGatewayKey,
    },
  });

  const result = await ioClient.query(
    {
      query: gql(getIntrospectionQuery()),
    },
    {
      cookies: {
        logUuid: '',
      },
    },
  );

  if (!fs.existsSync('graphql')) {
    fs.mkdirSync('graphql');
  }
  fs.writeFileSync(SCHEMA_FILE, JSON.stringify(result, null, 2));
}

copy();
