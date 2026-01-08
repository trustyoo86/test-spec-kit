import { Client } from '@notionhq/client';

export const notionClient = new Client({
  auth: process.env.NOTION_API_KEY,
});

export const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID || '';

// Types for Notion API responses
export interface NotionPage {
  id: string;
  properties: {
    Name: {
      title: Array<{
        plain_text: string;
      }>;
    };
    Slug: {
      rich_text: Array<{
        plain_text: string;
      }>;
    };
    Published: {
      checkbox: boolean;
    };
    Date: {
      date: {
        start: string;
      } | null;
    };
    Tags: {
      multi_select: Array<{
        name: string;
      }>;
    };
    Excerpt: {
      rich_text: Array<{
        plain_text: string;
      }>;
    };
    Cover: {
      files: Array<{
        name: string;
        type: string;
        file: {
          url: string;
          expiry_time: string;
        };
      }> | null;
    };
  };
  created_time: string;
  last_edited_time: string;
  url: string;
}

export interface GetDatabaseParams {
  pageSize?: number;
  startCursor?: string;
  filter?: any;
}

export async function getDatabase({
  pageSize = 10,
  startCursor,
  filter = {
    and: [
      {
        property: 'Published',
        checkbox: {
          equals: true,
        },
      },
    ],
  },
}: GetDatabaseParams = {}) {
  try {
    const response = await notionClient.databases.query({
      database_id: NOTION_DATABASE_ID,
      filter,
      page_size: pageSize,
      start_cursor: startCursor,
      sorts: [
        {
          property: 'Date',
          direction: 'descending',
        },
      ],
    });

    return response;
  } catch (error) {
    console.error('Error fetching Notion database:', error);
    throw error;
  }
}

export async function getPage(pageId: string) {
  try {
    const response = await notionClient.pages.retrieve({
      page_id: pageId,
    });
    return response as unknown as NotionPage;
  } catch (error) {
    console.error(`Error fetching page ${pageId}:`, error);
    throw error;
  }
}

export async function getBlocks(blockId: string) {
  try {
    const response = await notionClient.blocks.children.list({
      block_id: blockId,
      page_size: 50,
    });
    return response.results;
  } catch (error) {
    console.error(`Error fetching blocks for ${blockId}:`, error);
    throw error;
  }
}
