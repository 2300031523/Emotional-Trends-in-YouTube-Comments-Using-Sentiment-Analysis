from flask import Flask, request, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.json
    url = data.get("url")

    positive  = random.randint(50, 150)
    negative  = random.randint(10, 50)
    neutral   = random.randint(20, 80)
    happy     = random.randint(20, 80)
    sad       = random.randint(5, 40)
    excited   = random.randint(10, 60)
    angry     = random.randint(5, 30)
    surprised = random.randint(5, 30)

    total = positive + negative + neutral + happy + sad + excited + angry + surprised

    return jsonify({
        "total":     total,
        "positive":  positive,
        "negative":  negative,
        "neutral":   neutral,
        "happy":     happy,
        "sad":       sad,
        "excited":   excited,
        "angry":     angry,
        "surprised": surprised
    })

if __name__ == '__main__':
    app.run(debug=True)