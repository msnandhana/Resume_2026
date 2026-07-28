from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


# -----------------------------
# USER MODEL
# -----------------------------
class User(db.Model):

    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(100), nullable=False)

    email = db.Column(db.String(120), unique=True, nullable=False)

    created_at = db.Column(db.DateTime, server_default=db.func.now())


# -----------------------------
# RESUME MODEL
# -----------------------------
class Resume(db.Model):

    __tablename__ = "resumes"

    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(100))

    title = db.Column(db.String(100))

    email = db.Column(db.String(120))

    phone = db.Column(db.String(20))

    location = db.Column(db.String(150))

    linkedin = db.Column(db.String(250))

    summary = db.Column(db.Text)

    skills = db.Column(db.Text)

    education = db.Column(db.Text)

    experience = db.Column(db.Text)

    projects = db.Column(db.Text)

    strengths = db.Column(db.Text)

    certifications = db.Column(db.Text)

    achievements = db.Column(db.Text)

    languages = db.Column(db.Text)

    photo = db.Column(db.String(250))

    template = db.Column(db.String(30), default="modern")

    created_at = db.Column(db.DateTime, server_default=db.func.now())

    def __repr__(self):
        return f"<Resume {self.name}>"