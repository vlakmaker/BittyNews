import sqlite3, os, sys


DB = os.getenv("BITTYNEWS_DB", os.path.join(os.path.dirname(__file__), "bittynews.db"))
base = os.path.join(os.path.dirname(__file__), "api", "migrations")


scripts = [
os.path.join(base, "001_indexes.sql"),
os.path.join(base, "002_fts5.sql"),
]


print(f"Using DB: {DB}")
con = sqlite3.connect(DB)
for path in scripts:
    print(f"Applying {os.path.basename(path)}…")
    with open(path, "r", encoding="utf-8") as f:
        con.executescript(f.read())
con.commit(); con.close()
print("Done.")