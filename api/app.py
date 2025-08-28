import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db import engine, Base
from .routers import articles, stats


Base.metadata.create_all(bind=engine)


app = FastAPI(title="BittyNews API", version="0.1.0")


frontend_origin = os.getenv("BITTYNEWS_UI_ORIGIN", "http://localhost:4321")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(articles.router, prefix="/api")
app.include_router(stats.router, prefix="/api")

@app.get("/api/healthz")
def healthz():
    return {"ok": True}