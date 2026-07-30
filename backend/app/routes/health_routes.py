from flask import Blueprint, jsonify

health_blueprint = Blueprint(
    "health",
    __name__,
    url_prefix="/api"
)


@health_blueprint.get("/health")
def health():
    return jsonify(
        {
            "success": True,
            "application": "SmartDoc AI",
            "message": "Backend is running successfully",
            "version": "1.0.0"
        }
    )