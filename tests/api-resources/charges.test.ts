// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource charges', () => {
  smokeCase(
    'charges.retrieve:required',
    { operation: 'retrieve', path: '/v1/charges/{id}' },
    'retrieve: only required params',
    async () => {
      const charge = await client.charges.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'charges.retrieve:all',
    { operation: 'retrieve', path: '/v1/charges/{id}' },
    'retrieve: required and optional params',
    async () => {
      const charge = await client.charges.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'charges.update:required',
    { operation: 'update', path: '/v1/charges/{id}' },
    'update: only required params',
    async () => {
      const charge = await client.charges.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        description: 'Monthly subscription fee',
        amount: 10000,
        payment_date: '2024-01-01',
      });
    },
  );
  smokeCase(
    'charges.update:all',
    { operation: 'update', path: '/v1/charges/{id}' },
    'update: required and optional params',
    async () => {
      const charge = await client.charges.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        description: 'Monthly subscription fee',
        amount: 10000,
        payment_date: '2024-01-01',
        metadata: {},
      });
    },
  );
  smokeCase(
    'charges.create:required',
    { operation: 'create', path: '/v1/charges' },
    'create: only required params',
    async () => {
      const charge = await client.charges.create({
        paykey: '',
        description: 'Monthly subscription fee',
        amount: 10000,
        currency: 'USD',
        payment_date: '2024-01-01',
        consent_type: 'internet',
        device: {
          ip_address: '192.168.1.1',
        },
        external_id: '',
        config: {
          balance_check: 'enabled',
        },
      });
    },
  );
  smokeCase(
    'charges.create:all',
    { operation: 'create', path: '/v1/charges' },
    'create: required and optional params',
    async () => {
      const charge = await client.charges.create({
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        paykey: '',
        description: 'Monthly subscription fee',
        amount: 10000,
        currency: 'USD',
        payment_date: '2024-01-01',
        consent_type: 'internet',
        device: {
          ip_address: '192.168.1.1',
        },
        external_id: '',
        config: {
          balance_check: 'enabled',
          sandbox_outcome: 'standard',
          auto_hold: false,
          auto_hold_message: '',
        },
        metadata: {},
      });
    },
  );
  smokeCase(
    'charges.hold:required',
    { operation: 'hold', path: '/v1/charges/{id}/hold' },
    'hold: only required params',
    async () => {
      const charge = await client.charges.hold('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'charges.hold:all',
    { operation: 'hold', path: '/v1/charges/{id}/hold' },
    'hold: required and optional params',
    async () => {
      const charge = await client.charges.hold('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        reason: '',
      });
    },
  );
  smokeCase(
    'charges.release:required',
    { operation: 'release', path: '/v1/charges/{id}/release' },
    'release: only required params',
    async () => {
      const charge = await client.charges.release('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'charges.release:all',
    { operation: 'release', path: '/v1/charges/{id}/release' },
    'release: required and optional params',
    async () => {
      const charge = await client.charges.release('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        reason: '',
      });
    },
  );
  smokeCase(
    'charges.cancel:required',
    { operation: 'cancel', path: '/v1/charges/{id}/cancel' },
    'cancel: only required params',
    async () => {
      const charge = await client.charges.cancel('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'charges.cancel:all',
    { operation: 'cancel', path: '/v1/charges/{id}/cancel' },
    'cancel: required and optional params',
    async () => {
      const charge = await client.charges.cancel('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        reason: '',
      });
    },
  );
  smokeCase(
    'charges.listUnmasked:required',
    { operation: 'listUnmasked', path: '/v1/charges/{id}/unmask' },
    'listUnmasked: only required params',
    async () => {
      const unmaskedCharge = await client.charges.listUnmasked('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'charges.listUnmasked:all',
    { operation: 'listUnmasked', path: '/v1/charges/{id}/unmask' },
    'listUnmasked: required and optional params',
    async () => {
      const unmaskedCharge = await client.charges.listUnmasked('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'charges.resubmit:required',
    { operation: 'resubmit', path: '/v1/charges/{id}/resubmit' },
    'resubmit: only required params',
    async () => {
      const charge = await client.charges.resubmit('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'charges.resubmit:all',
    { operation: 'resubmit', path: '/v1/charges/{id}/resubmit' },
    'resubmit: required and optional params',
    async () => {
      const charge = await client.charges.resubmit('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        description: '',
        payment_date: '2024-01-01',
        external_id: '',
      });
    },
  );
  smokeCase(
    'charges.refund:required',
    { operation: 'refund', path: '/v1/charges/{id}/refund' },
    'refund: only required params',
    async () => {
      const payout = await client.charges.refund('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'charges.refund:all',
    { operation: 'refund', path: '/v1/charges/{id}/refund' },
    'refund: required and optional params',
    async () => {
      const payout = await client.charges.refund('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        amount: 5000,
        description: '',
        external_id: '',
        payment_date: '2024-01-01',
        metadata: {},
      });
    },
  );
  smokeCase(
    'charges.uploadAuthorizationProof:required',
    { operation: 'uploadAuthorizationProof', path: '/v1/charges/{id}/authorization' },
    'uploadAuthorizationProof: only required params',
    async () => {
      const charge = await client.charges.uploadAuthorizationProof('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        File: new File(['file'], 'file'),
      });
    },
  );
  smokeCase(
    'charges.uploadAuthorizationProof:all',
    { operation: 'uploadAuthorizationProof', path: '/v1/charges/{id}/authorization' },
    'uploadAuthorizationProof: required and optional params',
    async () => {
      const charge = await client.charges.uploadAuthorizationProof('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        File: new File(['file'], 'file'),
      });
    },
  );
});
