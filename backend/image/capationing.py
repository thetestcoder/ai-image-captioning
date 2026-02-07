from transformers import pipeline

generator = pipeline("image-to-text", "Salesforce/blip-image-captioning-large")


def generate_caption(image_path):
    caption = generator(image_path)[0]["generated_text"]
    return caption
