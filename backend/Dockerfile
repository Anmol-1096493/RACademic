FROM python:3.11-slim

WORKDIR /app

COPY . .

COPY ./requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

EXPOSE 5000

# Start the Flask app
CMD ["python", "app.py"]
