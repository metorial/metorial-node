import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConsumerProvidersCatalogListOutput = {
  object: 'list';
  items: (
    | {
        object: 'consumer.provider_catalog_item';
        id: string;
        type: 'provider_template';
        name: string;
        description: string | null;
        availability: 'available_now' | 'request_access';
        hasPendingAccessRequest: boolean;
        consumerAccessIds: string[];
        groupIds: string[];
        integrationId: string | null;
        providerTemplate: {
          object: 'provider.template#preview';
          id: string;
          status: 'active' | 'archived' | 'deleted';
          name: string;
          description: string | null;
          metadata: Record<string, any>;
          integrationId: string | null;
          createdAt: Date;
          updatedAt: Date;
        };
        listing: {
          object: 'consumer.provider_catalog_item.listing';
          id: string;
          name: string;
          description: string | null;
          imageUrl: string;
          provider: {
            object: 'consumer.provider_catalog_item.listing.provider';
            id: string;
            name: string;
            slug: string;
            specificationId: string | null;
            publisherImageUrl: string | null;
          };
        } | null;
        providerListings: {
          object: 'consumer.provider_catalog_item.listing';
          id: string;
          name: string;
          description: string | null;
          imageUrl: string;
          provider: {
            object: 'consumer.provider_catalog_item.listing.provider';
            id: string;
            name: string;
            slug: string;
            specificationId: string | null;
            publisherImageUrl: string | null;
          };
        }[];
        providers: {
          object: 'consumer.integration_provider';
          id: string;
          integrationId: string;
          name: string;
          status:
            'connected' | 'needs_reauth' | 'missing' | 'no_credential_option';
          accountIds: string[];
          serviceAccounts: {
            object: 'consumer.integration_provider.service_account';
            id: string;
            name: string;
            isDefault: boolean;
          }[];
          personalAllowed: boolean;
          setupRequired: boolean;
          catalogListing: {
            object: 'consumer.provider_catalog_item.listing';
            id: string;
            name: string;
            description: string | null;
            imageUrl: string;
            provider: {
              object: 'consumer.provider_catalog_item.listing.provider';
              id: string;
              name: string;
              slug: string;
              specificationId: string | null;
              publisherImageUrl: string | null;
            };
          } | null;
        }[];
        integrations: {
          object: 'consumer.provider_catalog_item.integration';
          integrationId: string;
          name: string;
          status: 'connected' | 'needs_account' | 'not_entitled';
        }[];
      }
    | {
        object: 'consumer.provider_catalog_item';
        id: string;
        type: 'magic_mcp_server';
        name: string;
        description: string | null;
        availability: 'available_now' | 'request_access';
        hasPendingAccessRequest: boolean;
        consumerAccessIds: string[];
        groupIds: string[];
        integrationId: string | null;
        magicMcpServer: {
          object: 'magic_mcp.server#preview';
          id: string;
          status: 'active' | 'disabled' | 'archived' | 'deleted';
          name: string | null;
          description: string | null;
        };
        providerListings: {
          object: 'consumer.provider_catalog_item.listing';
          id: string;
          name: string;
          description: string | null;
          imageUrl: string;
          provider: {
            object: 'consumer.provider_catalog_item.listing.provider';
            id: string;
            name: string;
            slug: string;
            specificationId: string | null;
            publisherImageUrl: string | null;
          };
        }[];
      }
  )[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapConsumerProvidersCatalogListOutput =
  /* @__PURE__ */ createMapper<ConsumerProvidersCatalogListOutput>(
    [
      7,
      [
        3,
        [
          [
            0,
            [
              1,
              [
                'has_pending_access_request',
                'consumer_access_ids',
                'group_ids',
                'integration_id',
                [
                  'provider_template',
                  1,
                  [1, ['integration_id', 'created_at', 'updated_at']]
                ],
                [
                  'listing',
                  0,
                  [
                    1,
                    [
                      'image_url',
                      [
                        'provider',
                        0,
                        [1, ['specification_id', 'publisher_image_url']]
                      ]
                    ]
                  ]
                ],
                [
                  'provider_listings',
                  1,
                  [
                    2,
                    [
                      1,
                      [
                        'image_url',
                        [
                          'provider',
                          0,
                          [1, ['specification_id', 'publisher_image_url']]
                        ]
                      ]
                    ]
                  ]
                ],
                [
                  'providers',
                  0,
                  [
                    2,
                    [
                      1,
                      [
                        'integration_id',
                        'account_ids',
                        ['service_accounts', 1, [2, [1, ['is_default']]]],
                        'personal_allowed',
                        'setup_required',
                        [
                          'catalog_listing',
                          1,
                          [
                            1,
                            [
                              'image_url',
                              [
                                'provider',
                                0,
                                [1, ['specification_id', 'publisher_image_url']]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ]
                ],
                ['integrations', 0, [2, [1, ['integration_id']]]],
                'magic_mcp_server'
              ]
            ]
          ]
        ]
      ]
    ],
    1
  );

export type ConsumerProvidersCatalogListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  search?: string | undefined;
  providerGroupId?: string | string[] | undefined;
  categoryId?: string | string[] | undefined;
  connectionStatus?:
    | 'connected'
    | 'not_connected'
    | ('connected' | 'not_connected')[]
    | undefined;
};

export let mapConsumerProvidersCatalogListQuery =
  /* @__PURE__ */ createMapper<ConsumerProvidersCatalogListQuery>([
    3,
    [[0, [1, ['provider_group_id', 'category_id', 'connection_status']]]]
  ]);
