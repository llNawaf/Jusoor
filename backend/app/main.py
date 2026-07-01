from fastapi import FastAPI

app = FastAPI(title="Jusoor API")

@app.get("/")
def read_root():
    return {"message": "Welcome to Jusoor API"}
