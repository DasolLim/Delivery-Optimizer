from flask import Flask, jsonify
from flask_cors import CORS
import subprocess
import json
import os

app = Flask(__name__)
CORS(app)

# Path to backend.exe
BACKEND_EXE_PATH = os.path.join(
    os.path.dirname(__file__), "backend", "build", "Debug", "backend.exe"
)

@app.route("/routes", methods=["GET"])
def get_routes():
    try:
        # Run backend.exe and capture its stdout
        result = subprocess.run(
            [BACKEND_EXE_PATH],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )

        if result.returncode != 0:
            return jsonify({"error": result.stderr}), 500

        # Parse backend JSON output
        data = json.loads(result.stdout)
        return jsonify(data)

    except json.JSONDecodeError:
        return jsonify({"error": "Backend did not return valid JSON"}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    # Allow requests from your frontend
    from flask_cors import CORS
    CORS(app)
    app.run(debug=True)
