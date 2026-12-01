// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource bridge', () => {
  smokeCase(
    'bridge.createBankAccountPaykey:required',
    { operation: 'createBankAccountPaykey', path: '/v1/bridge/bank_account' },
    'createBankAccountPaykey: only required params',
    async () => {
      const paykey = await client.bridge.createBankAccountPaykey({
        customer_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        routing_number: 'xxxxxxxxx',
        account_number: '',
        account_type: 'checking',
      });
    },
  );
  smokeCase(
    'bridge.createBankAccountPaykey:all',
    { operation: 'createBankAccountPaykey', path: '/v1/bridge/bank_account' },
    'createBankAccountPaykey: required and optional params',
    async () => {
      const paykey = await client.bridge.createBankAccountPaykey({
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        customer_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        routing_number: 'xxxxxxxxx',
        account_number: '',
        account_type: 'checking',
        metadata: {},
        config: {
          sandbox_outcome: 'standard',
          processing_method: 'inline',
        },
        external_id: '',
      });
    },
  );
  smokeCase(
    'bridge.createPlaidPaykey:required',
    { operation: 'createPlaidPaykey', path: '/v1/bridge/plaid' },
    'createPlaidPaykey: only required params',
    async () => {
      const paykey = await client.bridge.createPlaidPaykey({
        customer_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        plaid_token: '',
      });
    },
  );
  smokeCase(
    'bridge.createPlaidPaykey:all',
    { operation: 'createPlaidPaykey', path: '/v1/bridge/plaid' },
    'createPlaidPaykey: required and optional params',
    async () => {
      const paykey = await client.bridge.createPlaidPaykey({
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        customer_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        plaid_token: '',
        metadata: {},
        config: {
          sandbox_outcome: 'standard',
          processing_method: 'inline',
        },
        external_id: '',
      });
    },
  );
  smokeCase(
    'bridge.createToken:required',
    { operation: 'createToken', path: '/v1/bridge/initialize' },
    'createToken: only required params',
    async () => {
      const bridgeToken = await client.bridge.createToken({
        customer_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'bridge.createToken:all',
    { operation: 'createToken', path: '/v1/bridge/initialize' },
    'createToken: required and optional params',
    async () => {
      const bridgeToken = await client.bridge.createToken({
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        customer_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        config: {
          sandbox_outcome: 'standard',
          processing_method: 'inline',
        },
        external_id: '',
      });
    },
  );
  smokeCase(
    'bridge.createQuilttPaykey:required',
    { operation: 'createQuilttPaykey', path: '/v1/bridge/quiltt' },
    'createQuilttPaykey: only required params',
    async () => {
      const revealedPaykey = await client.bridge.createQuilttPaykey({
        customer_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        quiltt_token: '',
      });
    },
  );
  smokeCase(
    'bridge.createQuilttPaykey:all',
    { operation: 'createQuilttPaykey', path: '/v1/bridge/quiltt' },
    'createQuilttPaykey: required and optional params',
    async () => {
      const revealedPaykey = await client.bridge.createQuilttPaykey({
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        customer_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        quiltt_token: '',
        metadata: {},
        config: {
          sandbox_outcome: 'standard',
          processing_method: 'inline',
        },
        external_id: '',
      });
    },
  );
});
