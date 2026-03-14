from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("face_login.html")

@app.route("/captcha")
def captcha():
    return render_template("captcha.html")

@app.route("/journal")
def journal():
    return render_template("index.html")

@app.route("/save", methods=["POST"])
def save():
    data = request.json
    text = data.get("text")

    with open("journal.txt","a") as f:
        f.write(text + "\n\n")

    return jsonify({"message":"Saved successfully"})


if __name__ == "__main__":
    app.run(debug=True)