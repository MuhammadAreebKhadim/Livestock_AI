from fastapi import FastAPI

app = FastAPI(
    title="LivestockCare AI API",
    description="API foundation for livestock video monitoring.",
    version="0.1.0",
)


@app.get("/api/health", tags=["health"])
def health_check() -> dict[str, str]:
    return {"status": "ok"}
