
import psycopg2

# Verbind met de PostgreSQL database
conn = psycopg2.connect(
    host="localhost",
    database="your_database",
    user="postgres",
    password="your_password"
)

cur = conn.cursor()

try:
    # Voeg likes en dislikes toe aan bestaande bronnen
    cur.execute('UPDATE bronnen SET "like" = 120, "dislike" = 3 WHERE id = 3;')
    cur.execute('UPDATE bronnen SET "like" = 98, "dislike" = 1 WHERE id = 4;')

    # Voeg extra tags toe
    cur.execute("INSERT INTO tags (naam) VALUES ('vue') ON CONFLICT DO NOTHING;")
    cur.execute("INSERT INTO tags (naam) VALUES ('sql') ON CONFLICT DO NOTHING;")

    # Haal de IDs van de net ingevoegde tags op
    cur.execute("SELECT id FROM tags WHERE naam = 'vue'")
    vue_tag_id = cur.fetchone()[0]
    cur.execute("SELECT id FROM tags WHERE naam = 'sql'")
    sql_tag_id = cur.fetchone()[0]

    # Voeg extra gebruikers toe
    cur.execute("""
        INSERT INTO gebruikers (email, wachtwoord_hash, displaynaam, is_admin)
        VALUES
        ('testuser1@hr.nl', 'test123', 'Test User 1', false),
        ('testuser2@hr.nl', 'test123', 'Test User 2', false),
        ('adminextra@hr.nl', 'admin123', 'Extra Admin', true)
        ON CONFLICT (email) DO NOTHING;
    """)

    # Voeg extra bronnen toe en bewaar hun gegenereerde IDs
    cur.execute("""
        INSERT INTO bronnen (titel, beschrijving, type, url, afbeelding_url, gebruiker_id, "like", "dislike")
        VALUES ('Vue.js Inleiding', 'Leer Vue.js stap voor stap.', 'video', 'https://vuejs.org', '', 1, 33, 1)
        RETURNING id;
    """)
    vue_bron_id = cur.fetchone()[0]

    cur.execute("""
        INSERT INTO bronnen (titel, beschrijving, type, url, afbeelding_url, gebruiker_id, "like", "dislike")
        VALUES ('SQL Expert Tips', 'Geavanceerde tips voor SQL queries.', 'boek', 'https://sql.com', '', 1, 72, 4)
        RETURNING id;
    """)
    sql_bron_id = cur.fetchone()[0]

    # Voeg koppelingen toe aan bronnen_tags met correcte ID's
    cur.execute("INSERT INTO bronnen_tags (bron_id, tag_id) VALUES (%s, %s)", (vue_bron_id, vue_tag_id))
    cur.execute("INSERT INTO bronnen_tags (bron_id, tag_id) VALUES (%s, %s)", (sql_bron_id, sql_tag_id))

    # Voeg favorieten toe (gebruik bestaande gebruikers en bovenstaande bron_id's)
    cur.execute("""
        INSERT INTO favorieten (gebruiker_id, bron_id)
        VALUES (1, %s), (2, %s)
        ON CONFLICT DO NOTHING;
    """, (vue_bron_id, sql_bron_id))

    conn.commit()
    print("✅ Testdata succesvol toegevoegd.")
except Exception as e:
    conn.rollback()
    print("❌ Fout tijdens toevoegen van testdata:", e)
finally:
    cur.close()
    conn.close()
