from flask import Flask, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

status_list = [
    "Online",
    "Offline",
    "Busy",
    "Away"
]

@app.route("/friend-status", methods=["GET"])
def get_friend_status():
    return jsonify({
        "name": "User1",
        # "status": random.choice(status_list)
        "status": "Offline"
    })

if __name__ == "__main__":
    app.run(debug=True)