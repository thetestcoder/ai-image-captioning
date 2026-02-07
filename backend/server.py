from io import BytesIO

from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from image.capationing import generate_caption
from PIL import Image

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/caption")
async def caption_image(image: UploadFile = File(...)):
    image_bytes = await image.read()

    image = Image.open(BytesIO(image_bytes)).convert("RGB")
    caption = generate_caption(image)
    return {"caption": caption}
