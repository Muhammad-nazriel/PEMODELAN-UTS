@echo off
echo Installing dependencies...
pip install -r requirements.txt

echo.
echo Starting Flask app...
python app_flask.py

pause

