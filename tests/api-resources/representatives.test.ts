// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource representatives', () => {
  smokeCase(
    'representatives.create:required',
    { operation: 'create', path: '/v1/representatives' },
    'create: only required params',
    async () => {
      const representative = await client.representatives.create({
        account_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        first_name: '',
        last_name: '',
        dob: '1980-01-01',
        ssn_last4: '1234',
        email: 'ron.swanson@pawnee.com',
        mobile_number: '+12128675309',
        relationship: {
          primary: false,
          control: false,
          owner: false,
        },
      });
    },
  );
  smokeCase(
    'representatives.create:all',
    { operation: 'create', path: '/v1/representatives' },
    'create: required and optional params',
    async () => {
      const representative = await client.representatives.create({
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        account_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        first_name: '',
        last_name: '',
        dob: '1980-01-01',
        ssn_last4: '1234',
        email: 'ron.swanson@pawnee.com',
        mobile_number: '+12128675309',
        relationship: {
          primary: false,
          control: false,
          owner: false,
          percent_ownership: 0,
          title: '',
        },
        external_id: '',
        metadata: {},
      });
    },
  );
  smokeCase(
    'representatives.list:required',
    { operation: 'list', path: '/v1/representatives' },
    'list: only required params',
    async () => {
      const representatives = await client.representatives.list({
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
      });
    },
  );
  smokeCase(
    'representatives.list:all',
    { operation: 'list', path: '/v1/representatives' },
    'list: required and optional params',
    async () => {
      const representatives = await client.representatives.list({
        account_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
        platform_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        organization_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        level: 'account',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'representatives.update:required',
    { operation: 'update', path: '/v1/representatives/{representative_id}' },
    'update: only required params',
    async () => {
      const representative = await client.representatives.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        first_name: 'Ron',
        last_name: 'Swanson',
        dob: '1980-01-01',
        ssn_last4: '1234',
        email: 'ron.swanson@pawnee.com',
        mobile_number: '+12128675309',
        relationship: {
          primary: false,
          control: false,
          owner: false,
        },
      });
    },
  );
  smokeCase(
    'representatives.update:all',
    { operation: 'update', path: '/v1/representatives/{representative_id}' },
    'update: required and optional params',
    async () => {
      const representative = await client.representatives.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        first_name: 'Ron',
        last_name: 'Swanson',
        dob: '1980-01-01',
        ssn_last4: '1234',
        email: 'ron.swanson@pawnee.com',
        mobile_number: '+12128675309',
        relationship: {
          primary: false,
          control: false,
          owner: false,
          percent_ownership: 0,
          title: '',
        },
        external_id: '',
        metadata: {},
      });
    },
  );
  smokeCase(
    'representatives.retrieve:required',
    { operation: 'retrieve', path: '/v1/representatives/{representative_id}' },
    'retrieve: only required params',
    async () => {
      const representative = await client.representatives.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'representatives.retrieve:all',
    { operation: 'retrieve', path: '/v1/representatives/{representative_id}' },
    'retrieve: required and optional params',
    async () => {
      const representative = await client.representatives.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'representatives.listUnmasked:required',
    { operation: 'listUnmasked', path: '/v1/representatives/{representative_id}/unmask' },
    'listUnmasked: only required params',
    async () => {
      const unmaskedRepresentative = await client.representatives.listUnmasked(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      );
    },
  );
  smokeCase(
    'representatives.listUnmasked:all',
    { operation: 'listUnmasked', path: '/v1/representatives/{representative_id}/unmask' },
    'listUnmasked: required and optional params',
    async () => {
      const unmaskedRepresentative = await client.representatives.listUnmasked(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          'Request-Id': 'requestId',
          'Correlation-Id': 'correlationId',
        },
      );
    },
  );
});
