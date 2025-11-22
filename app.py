from flask import Flask, render_template, jsonify
import pandas as pd
import numpy as np
from scipy.optimize import curve_fit
import os

app = Flask(__name__)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-key-for-development-only')

# Fungsi model Birth-Death
def birth_death_model(t, P0, r):
    return P0 * np.exp(r * (t - t[0]))

# Memuat dan memproses data
def load_and_process_data():
    try:
        df = pd.read_csv("indonesia_population.csv")
        df.columns = df.columns.str.strip().str.lower()
        df['population'] = df['population'].astype(str).str.replace(',', '').astype(float)
        
        # Hitung parameter model
        years = df['year'].values
        population = df['population'].values
        
        popt, pcov = curve_fit(birth_death_model, years, population, 
                               p0=[population[0], 0.01])
        
        P0_est, r_est = popt
        
        # Hitung b dan d
        birth_ratio = 17/1000
        death_ratio = 6/1000
        ratio = birth_ratio / death_ratio
        
        d_est = r_est / (ratio - 1)
        b_est = ratio * d_est
        
        # Prediksi untuk tahun depan
        future_years = np.arange(df['year'].min(), 2071)
        pred_population = birth_death_model(future_years, P0_est, r_est)
        
        # Simulasi iteratif
        sim_years = np.arange(df['year'].min(), 2071)
        sim_population = [P0_est]
        
        for t in range(1, len(sim_years)):
            P_prev = sim_population[-1]
            P_next = P_prev + (b_est - d_est) * P_prev
            sim_population.append(P_next)
        
        sim_population = np.array(sim_population)
        
        return {
            'df': df,
            'P0_est': float(P0_est),
            'r_est': float(r_est),
            'b_est': float(b_est),
            'd_est': float(d_est),
            'future_years': future_years.tolist(),
            'pred_population': pred_population.tolist(),
            'sim_years': sim_years.tolist(),
            'sim_population': sim_population.tolist()
        }
    except Exception as e:
        print(f"Error loading data: {e}")
        return None

# Route landing page
@app.route('/')
def landing():
    return render_template('landing.html')

# Route aplikasi utama
@app.route('/app')
def index():
    data = load_and_process_data()
    if data is None:
        return "Error loading data. Please check if indonesia_population.csv exists."
    
    # Format data untuk template
    template_data = {
        'df': {
            'year': data['df']['year'].tolist(),
            'population': data['df']['population'].tolist()
        },
        'P0_est': data['P0_est'],
        'r_est': data['r_est'],
        'b_est': data['b_est'],
        'd_est': data['d_est'],
        'future_years': data['future_years'],
        'pred_population': data['pred_population'],
        'sim_years': data['sim_years'],
        'sim_population': data['sim_population']
    }
    
    return render_template('index.html', data=template_data)

# API endpoint untuk data historis
@app.route('/api/historical')
def api_historical():
    data = load_and_process_data()
    if data is None:
        return jsonify({'error': 'Data not found'}), 404
    
    df = data['df']
    return jsonify({
        'years': df['year'].tolist(),
        'population': df['population'].tolist()
    })

# API endpoint untuk prediksi
@app.route('/api/prediction')
def api_prediction():
    data = load_and_process_data()
    if data is None:
        return jsonify({'error': 'Data not found'}), 404
    
    return jsonify({
        'years': data['future_years'],
        'population': data['pred_population']
    })

# API endpoint untuk simulasi
@app.route('/api/simulation')
def api_simulation():
    data = load_and_process_data()
    if data is None:
        return jsonify({'error': 'Data not found'}), 404
    
    return jsonify({
        'years': data['sim_years'],
        'population': data['sim_population']
    })

# API endpoint untuk parameter model
@app.route('/api/parameters')
def api_parameters():
    data = load_and_process_data()
    if data is None:
        return jsonify({'error': 'Data not found'}), 404
    
    return jsonify({
        'P0': data['P0_est'],
        'r': data['r_est'],
        'b': data['b_est'],
        'd': data['d_est']
    })

# API endpoint untuk statistik
@app.route('/api/statistics')
def api_statistics():
    data = load_and_process_data()
    if data is None:
        return jsonify({'error': 'Data not found'}), 404
    
    df = data['df']
    stats = {
        'min': float(df['population'].min()),
        'max': float(df['population'].max()),
        'mean': float(df['population'].mean()),
        'median': float(df['population'].median()),
        'std': float(df['population'].std()),
        'first_year': int(df['year'].min()),
        'last_year': int(df['year'].max()),
        'last_population': float(df['population'].iloc[-1])
    }
    
    return jsonify(stats)

# API endpoint untuk prediksi custom
@app.route('/api/predict', methods=['POST'])
def api_predict():
    try:
        from flask import request
        req_data = request.get_json()
        
        # Ambil parameter dari request
        P0 = float(req_data.get('P0', 0))
        r = float(req_data.get('r', 0))
        start_year = int(req_data.get('start_year', 1955))
        end_year = int(req_data.get('end_year', 2070))
        
        if P0 <= 0 or r == 0:
            return jsonify({'error': 'P0 harus > 0 dan r tidak boleh 0'}), 400
        
        # Hitung prediksi
        years = np.arange(start_year, end_year + 1)
        t0 = years[0]
        predictions = P0 * np.exp(r * (years - t0))
        
        return jsonify({
            'success': True,
            'years': years.tolist(),
            'predictions': predictions.tolist(),
            'parameters': {
                'P0': P0,
                'r': r,
                'start_year': start_year,
                'end_year': end_year
            }
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

# API endpoint untuk simulasi custom
@app.route('/api/simulate', methods=['POST'])
def api_simulate():
    try:
        from flask import request
        req_data = request.get_json()
        
        # Ambil parameter dari request
        P0 = float(req_data.get('P0', 0))
        b = float(req_data.get('b', 0))
        d = float(req_data.get('d', 0))
        start_year = int(req_data.get('start_year', 1955))
        end_year = int(req_data.get('end_year', 2070))
        
        if P0 <= 0:
            return jsonify({'error': 'P0 harus > 0'}), 400
        
        # Simulasi iteratif
        years = np.arange(start_year, end_year + 1)
        population = [P0]
        
        for t in range(1, len(years)):
            P_prev = population[-1]
            P_next = P_prev + (b - d) * P_prev
            population.append(P_next)
        
        return jsonify({
            'success': True,
            'years': years.tolist(),
            'population': population,
            'parameters': {
                'P0': P0,
                'b': b,
                'd': d,
                'r': b - d,
                'start_year': start_year,
                'end_year': end_year
            }
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)

