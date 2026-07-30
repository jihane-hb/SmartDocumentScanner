from flask import Flask
from flask_cors import CORS

from app.routes.document_routes import document_blueprint
from app.routes.health_routes import health_blueprint


def create_app():
    app = Flask(__name__)

    app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024

    CORS(
        app,
        resources={
            r"/api/*": {
                "origins": [
                    "http://localhost:5173",
                    "http://127.0.0.1:5173"
                ]
            }
        }
    )

    app.register_blueprint(health_blueprint)
    app.register_blueprint(document_blueprint)

    return app