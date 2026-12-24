import { inArray } from 'drizzle-orm';
import { db } from '@src/db';
import { tvSnapshots } from '@src/db/schema';

export async function writeTvSnapshot<T>(key: string, value: T): Promise<void> {
  const data = JSON.stringify(value);
  const fetchedAt = new Date().toISOString();
  await db.insert(tvSnapshots)
    .values({ key, data, fetchedAt })
    .onConflictDoUpdate({ target: tvSnapshots.key, set: { data, fetchedAt } });
}

export async function readFirstTvSnapshot<T>(keys: string[]): Promise<T | null> {
  const rows = await db.select().from(tvSnapshots).where(inArray(tvSnapshots.key, keys));
  for (const key of keys) {
    const row = rows.find((item) => item.key === key);
    if (!row) continue;
    try {
      return JSON.parse(row.data) as T;
    } catch {
      continue;
    }
  }
  return null;
}
