from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import requests
import os  # ← NEW

app = Flask(__name__)
CORS(app)
app.config['DEBUG'] = False  # ← NEW

API_KEY = '630a4f02552d844b41d72e9119fd0a80'
BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'
FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast'

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/weather')
def get_weather():
    city = request.args.get('city')
    if not city:
        return jsonify({'cod': 404, 'message': 'City required'}), 404
    
    params = {'q': city, 'appid': API_KEY, 'units': 'metric'}
    response = requests.get(BASE_URL, params=params)
    
    if response.status_code == 200:
        return jsonify(response.json())
    else:
        return jsonify({'cod': response.status_code, 'message': 'City not found'}), 404

@app.route('/forecast')
def get_forecast():
    city = request.args.get('city')
    if not city:
        return jsonify({'cod': 404, 'message': 'City required'}), 404
    
    params = {'q': city, 'appid': API_KEY, 'units': 'metric'}
    response = requests.get(FORECAST_URL, params=params)
    
    if response.status_code == 200:
        return jsonify(response.json())
    else:
        return jsonify({'cod': response.status_code, 'message': 'City not found'}), 404

if __name__ == "__main__":
    print("🌦️  Fantasy Weather App running on http://127.0.0.1:5000")
    print("✅ Using standard Flask: templates/ & static/ folders")
    app.run(debug=True, host='0.0.0.0', port=int(os.environ.get('PORT', 5000)))  # ← CHANGED
