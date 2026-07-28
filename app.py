from flask import Flask, render_template, request
from models import db
import os

app = Flask(__name__)

# -----------------------------
# CONFIGURATION
# -----------------------------
app.config["SECRET_KEY"] = "resume_builder_secret"
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["UPLOAD_FOLDER"] = "static/uploads"

db.init_app(app)

os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)

# -----------------------------
# HOME PAGE
# -----------------------------
@app.route("/")
def home():
    return render_template("home.html")


# -----------------------------
# FORM PAGE
# -----------------------------
@app.route("/create")
def create():
    return render_template("form.html")


# -----------------------------
# GENERATE RESUME
# -----------------------------
@app.route("/generate", methods=["POST"])
def generate():

    # Personal Information
    name = request.form.get("name", "")
    title = request.form.get("title", "")
    email = request.form.get("email", "")
    phone = request.form.get("phone", "")
    location = request.form.get("location", "")
    linkedin = request.form.get("linkedin", "")
    summary = request.form.get("summary", "")

    # Multiple Fields
    experience = [
        item.strip()
        for item in request.form.getlist("experience")
        if item.strip()
    ]

    education = [
        item.strip()
        for item in request.form.getlist("education")
        if item.strip()
    ]

    projects = [
        item.strip()
        for item in request.form.getlist("projects")
        if item.strip()
    ]

    skills = [
        item.strip()
        for item in request.form.getlist("skills")
        if item.strip()
    ]

    strengths = [
        item.strip()
        for item in request.form.get("strengths", "").split("\n")
        if item.strip()
    ]

    certifications = [
        item.strip()
        for item in request.form.get("certifications", "").split("\n")
        if item.strip()
    ]

    achievements = [
        item.strip()
        for item in request.form.get("achievements", "").split("\n")
        if item.strip()
    ]

    languages = [
        item.strip()
        for item in request.form.get("languages", "").split("\n")
        if item.strip()
    ]

    template = request.form.get("template", "modern")

    # -----------------------------
    # PHOTO UPLOAD
    # -----------------------------
    photo = request.files.get("photo")
    photo_path = None

    if photo and photo.filename:

        filename = photo.filename

        save_path = os.path.join(
            app.config["UPLOAD_FOLDER"],
            filename
        )

        photo.save(save_path)

        photo_path = "/" + save_path.replace("\\", "/")

    # -----------------------------
    # SEND DATA TO TEMPLATE
    # -----------------------------
    data = {

        "name": name,
        "title": title,

        "email": email,
        "phone": phone,
        "location": location,
        "linkedin": linkedin,

        "summary": summary,

        "experience": experience,
        "education": education,
        "skills": skills,
        "projects": projects,

        "strengths": strengths,
        "certifications": certifications,
        "achievements": achievements,
        "languages": languages,

        "photo": photo_path

    }

    # -----------------------------
    # TEMPLATE SELECTION
    # -----------------------------
    if template == "classic":
        page = "resume2.html"

    elif template == "minimal":
        page = "resume3.html"

    else:
        page = "resume1.html"

    return render_template(page, data=data)


# -----------------------------
# CREATE DATABASE
# -----------------------------
with app.app_context():
    db.create_all()


# -----------------------------
# RUN APP
# -----------------------------
if __name__ == "__main__":
    app.run(debug=True)