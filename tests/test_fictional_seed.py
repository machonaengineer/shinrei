"""Regression checks for new installations and databases with legacy fixtures."""
import sqlite3
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / 'supabase'
SEED = (ROOT / 'seed.sql').read_text()
MIGRATION = (ROOT / 'migrations/0004_hide_fictional_seed.sql').read_text()


class FictionalSeedTest(unittest.TestCase):
    def test_installers_keep_fixture_private(self):
        for name in ['setup.sql', 'phase1_step_a_setup.sql']:
            self.assertIn(SEED, (ROOT / name).read_text())
        self.assertNotIn("'published'", SEED)
        self.assertNotIn("'pending_review'", SEED)

    def test_cleanup_preserves_unrelated_rows_and_is_repeatable(self):
        db = sqlite3.connect(':memory:')
        db.executescript("""
            attach ':memory:' as public;
            create table public.spots(id integer primary key, name, slug, description,
                prefecture, prefecture_slug, city, address_public, lat, lng,
                location_precision, category, category_slug, danger_level,
                scary_score, review_count, is_private_property, is_entry_prohibited, status);
            create table public.reviews(spot_id, user_name, body, scary_score, visited_at, status);
        """)
        db.executescript(SEED.split('do $$')[0].replace("'hidden'", "'published'"))
        db.executescript("""
            update public.spots set status='pending_review' where slug='kyu-tomono-eki-ato';
            insert into public.spots(name,slug,description,status)
              values('黒森橋','unrelated','別の情報源','published');
            insert into public.reviews select spot_id,user_name,'別の投稿',scary_score,
              visited_at,'published' from public.reviews limit 1;
        """)
        for _ in range(2):
            db.executescript(MIGRATION)
            for table, hidden in [('spots', 7), ('reviews', 6)]:
                counts = dict(db.execute(f'select status,count(*) from public.{table} group by status'))
                self.assertEqual(counts, {'hidden': hidden, 'published': 1})
        db.close()


if __name__ == '__main__':
    unittest.main()
