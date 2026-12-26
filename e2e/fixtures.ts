import { test as base, expect, type Route } from '@playwright/test';

/** Deterministic stand-in for the hosted mock API (apiary-mock.com) used by the docs examples. */
const FIRST_NAMES = ['Ada', 'Bruno', 'Clara', 'David', 'Elsa', 'Felix', 'Greta'];
const LAST_NAMES = ['Andersson', 'Berg', 'Costa', 'Dahl', 'Eriksen'];
const COLORS = ['#1f77b4', '#ff7f0e', '#2ca02c'];

/** Last name shared by exactly `RARE_COUNT` people, fewer than fit on one page. */
export const RARE_LAST_NAME = 'Zetterlund';
export const RARE_COUNT = 4;

export const PEOPLE = Array.from({ length: 100 }, (_, i) => {
  const first_name = FIRST_NAMES[i % FIRST_NAMES.length];
  const last_name = i % 25 === 7 ? RARE_LAST_NAME : LAST_NAMES[i % LAST_NAMES.length];
  return {
    id: i + 1,
    first_name,
    last_name,
    gender: i % 2 === 0 ? 'Female' : 'Male',
    birthday: new Date(Date.UTC(1950 + (i % 50), i % 12, (i % 28) + 1)).toISOString(),
    email: `${first_name}.${last_name}${i + 1}@example.com`.toLowerCase(),
    favorite_color: COLORS[i % COLORS.length],
  };
});

type Person = (typeof PEOPLE)[number];

/** Sorts and paginates like the server-side endpoint, or returns everything when no page is requested. */
function respond(params: URLSearchParams) {
  if (!params.has('page')) return { data: PEOPLE };

  const page = Number(params.get('page'));
  const pageSize = Number(params.get('page_size') ?? 10);
  // e.g. "+id,-last_name"; an unescaped "+" arrives as a space.
  const sorting = (params.get('sort_by') ?? '')
    .split(',')
    .filter(Boolean)
    .map((param) => ({
      key: param.replace(/^[+\- ]/, '') as keyof Person,
      order: param.startsWith('-') ? 'desc' : 'asc',
    }));

  const sorted = [...PEOPLE].sort((a, b) => {
    for (const { key, order } of sorting) {
      const result = a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0;
      if (result !== 0) return order === 'desc' ? -result : result;
    }
    return 0;
  });
  const pageTotal = Math.ceil(sorted.length / pageSize);

  return {
    data: sorted.slice((page - 1) * pageSize, page * pageSize),
    paging: {
      pageCurrent: page,
      pageNext: page < pageTotal ? page + 1 : null,
      pagePrevious: page > 1 ? page - 1 : null,
      pageSize,
      numberOfRecords: sorted.length,
      pageTotal,
    },
    sorting,
  };
}

async function mockApi(route: Route) {
  const { pathname, searchParams } = new URL(route.request().url());
  const headers = { 'access-control-allow-origin': '*' };
  if (pathname !== '/data') return route.fulfill({ status: 404, headers });
  return route.fulfill({ headers, json: respond(searchParams) });
}

/** `test` with the docs' external API mocked on every page. */
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route(/^https:\/\/[^/]+\.apiary-mock\.com\//, mockApi);
    await use(page);
  },
});

export { expect };
