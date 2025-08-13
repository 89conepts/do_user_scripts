from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for cross-origin requests from the frontend

@app.route('/api/recipes', methods=['POST'])
def get_recipes():
    data = request.get_json()

    # Defensive check for data and ingredients key
    if not data or 'ingredients' not in data:
        return jsonify({"error": "Missing 'ingredients' in request"}), 400

    ingredients = data.get('ingredients', [])
    # Normalize ingredients to lowercase for easier matching
    ingredients = [ingredient.lower() for ingredient in ingredients]

    # Simple hardcoded recipe logic for the MVP.
    # In a real app, this would query a database and use a sophisticated matching algorithm.
    if 'chicken' in ingredients and 'broccoli' in ingredients and 'rice' in ingredients:
        recipe = {
            "name": "Chicken, Broccoli, and Rice Casserole",
            "description": "A simple and delicious one-pan meal, perfect for a weeknight dinner.",
            "instructions": [
                "1. Preheat oven to 375°F (190°C).",
                "2. Cook rice according to package directions.",
                "3. While rice is cooking, cut chicken and broccoli into bite-sized pieces.",
                "4. In a large bowl, mix the cooked rice, raw chicken, broccoli, and a can of cream of chicken soup.",
                "5. Pour into a greased 9x13 inch baking dish.",
                "6. Bake for 25-30 minutes, or until the chicken is cooked through and the casserole is bubbly."
            ]
        }
    else:
        recipe = {
            "name": "Pantry Surprise Pasta",
            "description": "A flexible pasta dish you can make with almost any ingredients you have on hand.",
            "instructions": [
                "1. Boil water in a large pot.",
                "2. Add pasta and cook as directed on the package.",
                "3. While pasta cooks, sautee any vegetables you have (like onions, garlic, or peppers) in olive oil.",
                "4. Drain pasta, and toss with the sauteed veggies and your favorite sauce or just olive oil and cheese."
            ]
        }

    return jsonify(recipe)

if __name__ == '__main__':
    # Running on 0.0.0.0 makes it accessible from the container's network
    app.run(host='0.0.0.0', port=5000, debug=True)
