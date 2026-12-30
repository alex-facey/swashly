from flask import Flask

app = Flask(__name__)

# the /health address only says the API is running 
@app.get("/health")
def health():
    return {"status": "ok"}
