from pathlib import Path

from flask import Blueprint, jsonify, request
from werkzeug.utils import secure_filename

from app.services.ocr_service import extract_text

document_blueprint = Blueprint(
    "documents",
    __name__,
    url_prefix="/api/documents"
)

UPLOAD_FOLDER = Path("uploads")
UPLOAD_FOLDER.mkdir(exist_ok=True)


@document_blueprint.post("/analyze")
def analyze_document():

    if "document" not in request.files:
        return jsonify({
            "success": False,
            "message": "No document received."
        }), 400

    document = request.files["document"]

    if document.filename == "":
        return jsonify({
            "success": False,
            "message": "No file selected."
        }), 400

    filename = secure_filename(document.filename)

    file_path = UPLOAD_FOLDER / filename

    document.save(file_path)

    try:

        detected_text = extract_text(str(file_path))

        return jsonify({
            "success": True,
            "filename": filename,
            "text": detected_text
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500