from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('home.html')

@app.route('/form')
def form():
    return render_template('form.html')

@app.route('/generate', methods=['POST'])
def generate():

    data = {

        "name": request.form['name'],
        "title": request.form['title'],
        "email": request.form['email'],
        "phone": request.form['phone'],
        "location": request.form['location'],
        "linkedin": request.form['linkedin'],
        "summary": request.form['summary'],
        "experience": request.form.getlist('experience'),
        "education": request.form.getlist('education'),
        "skills": request.form.getlist('skills'),
        "strengths": request.form.get('strengths', ''),
        "projects": request.form.getlist('projects'),
        "certifications": request.form.get('certifications', ''),
        "achievements": request.form.get('achievements', ''),
        "languages": request.form.get('languages', '')

    }

    return render_template(
        'resume.html',
        data=data
    )

if __name__ == '__main__':
    app.run(debug=True)