// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accountSettings', () => {
  smokeCase(
    'accountSettings.retrieve:required',
    { operation: 'retrieve', path: '/v1/account_settings/{account_id}' },
    'retrieve: only required params',
    async () => {
      const accountSettings = await client.accountSettings.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'accountSettings.retrieve:all',
    { operation: 'retrieve', path: '/v1/account_settings/{account_id}' },
    'retrieve: required and optional params',
    async () => {
      const accountSettings = await client.accountSettings.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
});
