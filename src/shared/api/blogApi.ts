import { createApi, fetchBaseQuery, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import { NotionPage, getDatabase, GetDatabaseParams } from './notion';

// Types for custom base query
interface CustomBaseQueryArgs {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body?: Record<string, unknown>;
  params?: Record<string, string | number | boolean>;
}

// Custom query function type for RTK Query
const customBaseQuery: BaseQueryFn<CustomBaseQueryArgs, unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
  try {
    // In a real implementation, you would use the baseQuery to make the request
    // For now, we'll just use it to satisfy the type system
    const result = await fetchBaseQuery({
      baseUrl: '/api',
    })(args, api, extraOptions);
    return result;
  } catch (error) {
    return {
      error: {
        status: 'CUSTOM_ERROR',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
    };
  }
};

// Helper to convert Error to FetchBaseQueryError
const handleError = (error: unknown): { error: FetchBaseQueryError } => {
  if (error instanceof Error) {
    return {
      error: {
        status: 'CUSTOM_ERROR',
        error: error.message,
      },
    };
  }
  return {
    error: {
      status: 'CUSTOM_ERROR',
      error: 'An unknown error occurred',
    },
  };
};

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  tags: string[];
  excerpt: string;
  coverImage?: string;
  url: string;
  lastEdited: string;
}

export const blogApi = createApi({
  reducerPath: 'blogApi',
  baseQuery: customBaseQuery,
  tagTypes: ['BlogPost'],
  endpoints: (builder) => ({
    getPosts: builder.query<{ posts: BlogPost[]; nextCursor?: string }, { pageSize?: number; cursor?: string }>({
      async queryFn({ pageSize = 10, cursor }) {
        try {
          const response = await getDatabase({
            pageSize,
            startCursor: cursor,
          });

          const posts = response.results.map((page: NotionPage) => {
            const properties = page.properties;
            return {
              id: page.id,
              title: properties.Name.title[0]?.plain_text || 'Untitled',
              slug: properties.Slug.rich_text[0]?.plain_text || '',
              date: properties.Date.date?.start || page.created_time,
              tags: properties.Tags.multi_select.map((tag) => tag.name),
              excerpt: properties.Excerpt.rich_text[0]?.plain_text || '',
              coverImage: properties.Cover.files?.[0]?.file?.url || '',
              url: page.url,
              lastEdited: page.last_edited_time,
            };
          });

          return {
            data: {
              posts,
              nextCursor: response.next_cursor || undefined,
            },
          };
        } catch (error) {
          return handleError(error);
        }
      },
      providesTags: (result) =>
        result
          ? [
              ...result.posts.map(({ id }) => ({ type: 'BlogPost' as const, id })),
              { type: 'BlogPost', id: 'LIST' },
            ]
          : [{ type: 'BlogPost', id: 'LIST' }],
    }),
    
    getPostBySlug: builder.query<BlogPost, string>({
      async queryFn(slug) {
        try {
          const response = await getDatabase({
            filter: {
              and: [
                {
                  property: 'Slug',
                  rich_text: {
                    equals: slug,
                  },
                },
                {
                  property: 'Published',
                  checkbox: {
                    equals: true,
                  },
                },
              ],
            },
          });

          if (!response.results.length) {
            throw new Error('Post not found');
          }

          const page = response.results[0] as unknown as NotionPage;
          const properties = page.properties;
          
          const post = {
            id: page.id,
            title: properties.Name.title[0]?.plain_text || 'Untitled',
            slug: properties.Slug.rich_text[0]?.plain_text || '',
            date: properties.Date.date?.start || page.created_time,
            tags: properties.Tags.multi_select.map((tag) => tag.name),
            excerpt: properties.Excerpt.rich_text[0]?.plain_text || '',
            coverImage: properties.Cover.files?.[0]?.file?.url || '',
            url: page.url,
            lastEdited: page.last_edited_time,
          };

          return { data: post };
        } catch (error) {
          return handleError(error);
        }
      },
      providesTags: (result, error, id) => [{ type: 'BlogPost', id }],
    }),
  }),
});

export const { useGetPostsQuery, useGetPostBySlugQuery } = blogApi;
