from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Backend Working"}


class PromptRequest(BaseModel):
    prompt: str


@app.post("/generate")
async def generate(data: PromptRequest):
    return {"prompt": data.prompt, "status": "received"}
