from flask import Flask, jsonify, render_template
import datetime
import socket
import os
from dotenv import load_dotenv

# Load environment variables from .env file if it exists
load_dotenv()

app = Flask(__name__)

@app.route('/')
def index():
    """Render the main dashboard page."""
    return render_template('index.html')

@app.route('/health')
def health():
    """Basic health check endpoint for Kubernetes."""
    return jsonify({"status": "healthy"}), 200

@app.route('/api/status')
def status():
    """Return application status, hostname, timestamp, and environment."""
    return jsonify({
        "status": "UP",
        "hostname": socket.gethostname(),
        "timestamp": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "environment": os.getenv("APP_ENV", "Development")
    })

if __name__ == '__main__':
    # Get port from environment or default to 5000
    port = int(os.getenv("PORT", 5000))
    app.run(host='0.0.0.0', port=port)
