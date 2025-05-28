import psycopg2
from backend.password_hashing import hash_password

# Verbind met de PostgreSQL database
conn = psycopg2.connect(
    host="localhost",
    database="your_database",
    user="postgres",
    password="your_password"
)

cur = conn.cursor()

password_1 = hash_password('test123')
password_2 = hash_password('test123')
password_3 = hash_password('test123')

try:
    cur.execute('UPDATE bronnen SET "like" = 120, "dislike" = 3 WHERE id = 3;')
    cur.execute('UPDATE bronnen SET "like" = 98, "dislike" = 1 WHERE id = 4;')

    cur.execute("INSERT INTO tags (naam) VALUES (%s) ON CONFLICT DO NOTHING;", ('vue',))
    cur.execute("INSERT INTO tags (naam) VALUES (%s) ON CONFLICT DO NOTHING;", ('sql',))

    cur.execute("SELECT id FROM tags WHERE naam = %s;", ('vue',))
    vue_tag_id = cur.fetchone()[0]

    cur.execute("SELECT id FROM tags WHERE naam = %s;", ('sql',))
    sql_tag_id = cur.fetchone()[0]

    cur.execute("""
        INSERT INTO gebruikers (email, wachtwoord_hash, displaynaam, is_admin)
        VALUES
            (%s, %s, %s, %s),
            (%s, %s, %s, %s),
            (%s, %s, %s, %s)
        ON CONFLICT (email) DO NOTHING;
    """, (
        'testuser1@hr.nl', password_1, 'Test User 1', False,
        'testuser2@hr.nl', password_2, 'Test User 2', False,
        'adminextra@hr.nl', password_3, 'Extra Admin', True
    ))

    cur.execute("""
        INSERT INTO bronnen (titel, beschrijving, type, url, afbeelding_url, gebruiker_id, "like", "dislike")
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
        RETURNING id;
    """, ('Vue.js Inleiding', 'Leer Vue.js stap voor stap.', 'video', 'https://vuejs.org', '', 1, 33, 1))
    vue_bron_id = cur.fetchone()[0]

    cur.execute("""
        INSERT INTO bronnen (titel, beschrijving, type, url, afbeelding_url, gebruiker_id, "like", "dislike")
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
        RETURNING id;
    """, ('SQL Expert Tips', 'Geavanceerde tips voor SQL queries.', 'boek', 'https://sql.com', '', 1, 72, 4))
    sql_bron_id = cur.fetchone()[0]

    cur.execute("INSERT INTO bronnen_tags (bron_id, tag_id) VALUES (%s, %s);", (vue_bron_id, vue_tag_id))
    cur.execute("INSERT INTO bronnen_tags (bron_id, tag_id) VALUES (%s, %s);", (sql_bron_id, sql_tag_id))

    cur.execute("""
        INSERT INTO favorieten (gebruiker_id, bron_id)
        VALUES (%s, %s), (%s, %s)
        ON CONFLICT DO NOTHING;
    """, (1, vue_bron_id, 2, sql_bron_id))

    conn.commit()
    print("Testdata succesvol toegevoegd.")
except Exception as e:
    conn.rollback()
    print("Fout tijdens toevoegen van testdata:", e)
finally:
    cur.close()
    conn.close()
