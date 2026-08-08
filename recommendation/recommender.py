from flask import Flask, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)
CORS(app)

# MongoDB connection
client = MongoClient("mongodb://127.0.0.1:27017")
db = client["proshop"]
products_collection = db["products"]


def get_recommendations(product_id, limit=4):
    products = list(products_collection.find())

    if not products:
        return []

    # Convert MongoDB IDs to strings
    product_ids = [str(product["_id"]) for product in products]

    if product_id not in product_ids:
        return []

    descriptions = []

    for product in products:
        text = (
            str(product.get("name", "")) + " " +
            str(product.get("category", "")) + " " +
            str(product.get("brand", "")) + " " +
            str(product.get("description", ""))
        )

        descriptions.append(text)

    # TF-IDF
    vectorizer = TfidfVectorizer(stop_words="english")

    tfidf_matrix = vectorizer.fit_transform(descriptions)

    # Cosine similarity
    similarity_matrix = cosine_similarity(tfidf_matrix)

    product_index = product_ids.index(product_id)

    similarity_scores = list(
        enumerate(similarity_matrix[product_index])
    )

    # Sort from highest similarity to lowest
    similarity_scores = sorted(
        similarity_scores,
        key=lambda x: x[1],
        reverse=True
    )

    recommendations = []

    for index, score in similarity_scores:

        # Don't recommend the same product
        if index == product_index:
            continue

        product = products[index]

        recommendations.append({
            "_id": str(product["_id"]),
            "name": product.get("name"),
            "image": product.get("image"),
            "price": product.get("price"),
            "rating": product.get("rating", 0),
            "category": product.get("category"),
            "similarity": round(float(score), 3)
        })

        if len(recommendations) >= limit:
            break

    return recommendations


@app.route("/recommend/<product_id>", methods=["GET"])
def recommend(product_id):

    recommendations = get_recommendations(product_id)

    return jsonify(recommendations)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Cartify AI Recommendation Service is running"
    })


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5001,
        debug=True
    )