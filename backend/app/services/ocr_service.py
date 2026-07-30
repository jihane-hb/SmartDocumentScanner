from pathlib import Path
from paddleocr import PaddleOCR

# Load the OCR model once when the application starts
ocr = PaddleOCR(
    lang="fr",
    use_doc_orientation_classify=False,
    use_doc_unwarping=False,
    use_textline_orientation=False,
)


def extract_text(image_path: str):
    """
    Extract all text from an image.

    Parameters:
        image_path (str): Path to the image.

    Returns:
        list[str]: Detected text lines.
    """

    image_path = str(Path(image_path))

    result = ocr.predict(image_path)

    texts = []

    for page in result:
        if "rec_texts" in page:
            texts.extend(page["rec_texts"])

    return texts