// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource organizations', () => {
  smokeCase(
    'organizations.create:required',
    { operation: 'create', path: '/v1/organizations' },
    'create: only required params',
    async () => {
      const organization = await client.organizations.create({
        name: '',
      });
    },
  );
  smokeCase(
    'organizations.create:all',
    { operation: 'create', path: '/v1/organizations' },
    'create: required and optional params',
    async () => {
      const organization = await client.organizations.create({
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        name: '',
        metadata: {},
        external_id: '',
      });
    },
  );
  smokeCase(
    'organizations.list:required',
    { operation: 'list', path: '/v1/organizations' },
    'list: only required params',
    async () => {
      const organizations = await client.organizations.list({
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
      });
    },
  );
  smokeCase(
    'organizations.list:all',
    { operation: 'list', path: '/v1/organizations' },
    'list: required and optional params',
    async () => {
      const organizations = await client.organizations.list({
        name: 'name',
        external_id: 'externalId',
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'organizations.retrieve:required',
    { operation: 'retrieve', path: '/v1/organizations/{organization_id}' },
    'retrieve: only required params',
    async () => {
      const organization = await client.organizations.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'organizations.retrieve:all',
    { operation: 'retrieve', path: '/v1/organizations/{organization_id}' },
    'retrieve: required and optional params',
    async () => {
      const organization = await client.organizations.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
});
