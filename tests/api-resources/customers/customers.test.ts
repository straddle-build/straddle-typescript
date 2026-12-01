// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource customers', () => {
  smokeCase(
    'customers.retrieve:required',
    { operation: 'retrieve', path: '/v1/customers/{id}' },
    'retrieve: only required params',
    async () => {
      const customer = await client.customers.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'customers.retrieve:all',
    { operation: 'retrieve', path: '/v1/customers/{id}' },
    'retrieve: required and optional params',
    async () => {
      const customer = await client.customers.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'customers.update:required',
    { operation: 'update', path: '/v1/customers/{id}' },
    'update: only required params',
    async () => {
      const customer = await client.customers.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        name: '',
        email: 'user@example.com',
        phone: '',
        device: {
          ip_address: '192.168.1.1',
        },
        status: 'verified',
      });
    },
  );
  smokeCase(
    'customers.update:all',
    { operation: 'update', path: '/v1/customers/{id}' },
    'update: required and optional params',
    async () => {
      const customer = await client.customers.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        name: '',
        email: 'user@example.com',
        address: {
          address1: '123 Main St',
          address2: 'Apt 1',
          city: 'Anytown',
          state: 'CA',
          zip: '12345',
        },
        phone: '',
        compliance_profile: {
          ssn: '123-45-6789',
          dob: '1969-04-20',
        },
        external_id: '',
        device: {
          ip_address: '192.168.1.1',
        },
        status: 'verified',
        metadata: {},
      });
    },
  );
  smokeCase(
    'customers.delete:required',
    { operation: 'delete', path: '/v1/customers/{id}' },
    'delete: only required params',
    async () => {
      const customer = await client.customers.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'customers.delete:all',
    { operation: 'delete', path: '/v1/customers/{id}' },
    'delete: required and optional params',
    async () => {
      const customer = await client.customers.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
      });
    },
  );
  smokeCase(
    'customers.list:required',
    { operation: 'list', path: '/v1/customers' },
    'list: only required params',
    async () => {
      const customerSummaries = await client.customers.list({
        page_number: 1,
        page_size: 100,
        sort_order: 'asc',
      });
    },
  );
  smokeCase(
    'customers.list:all',
    { operation: 'list', path: '/v1/customers' },
    'list: required and optional params',
    async () => {
      const customerSummaries = await client.customers.list({
        page_number: 1,
        page_size: 100,
        sort_by: 'name',
        sort_order: 'asc',
        created_from: '2024-01-01T00:00:00.000Z',
        created_to: '2024-01-01T00:00:00.000Z',
        name: 'name',
        external_id: 'externalId',
        email: 'email',
        status: ['pending'],
        search_text: 'searchText',
        types: ['individual'],
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'customers.create:required',
    { operation: 'create', path: '/v1/customers' },
    'create: only required params',
    async () => {
      const customer = await client.customers.create({
        name: 'Ron Swanson',
        type: 'individual',
        email: 'ron.swanson@pawnee.com',
        phone: '+12128675309',
        device: {
          ip_address: '192.168.1.1',
        },
      });
    },
  );
  smokeCase(
    'customers.create:all',
    { operation: 'create', path: '/v1/customers' },
    'create: required and optional params',
    async () => {
      const customer = await client.customers.create({
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        name: 'Ron Swanson',
        type: 'individual',
        email: 'ron.swanson@pawnee.com',
        address: {
          address1: '123 Main St',
          address2: 'Apt 1',
          city: 'Anytown',
          state: 'CA',
          zip: '12345',
        },
        phone: '+12128675309',
        compliance_profile: {
          ssn: '123-45-6789',
          dob: '1969-04-20',
        },
        external_id: 'customer_123',
        device: {
          ip_address: '192.168.1.1',
        },
        metadata: {},
        config: {
          sandbox_outcome: 'standard',
          processing_method: 'inline',
        },
      });
    },
  );
  smokeCase(
    'customers.listUnmasked:required',
    { operation: 'listUnmasked', path: '/v1/customers/{id}/unmasked' },
    'listUnmasked: only required params',
    async () => {
      const unmaskedCustomer = await client.customers.listUnmasked('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'customers.listUnmasked:all',
    { operation: 'listUnmasked', path: '/v1/customers/{id}/unmasked' },
    'listUnmasked: required and optional params',
    async () => {
      const unmaskedCustomer = await client.customers.listUnmasked('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'customers.refreshReview:required',
    { operation: 'refreshReview', path: '/v1/customers/{id}/refresh_review' },
    'refreshReview: only required params',
    async () => {
      const customer = await client.customers.refreshReview('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'customers.refreshReview:all',
    { operation: 'refreshReview', path: '/v1/customers/{id}/refresh_review' },
    'refreshReview: required and optional params',
    async () => {
      const customer = await client.customers.refreshReview('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
      });
    },
  );
});
