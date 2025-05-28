FROM python:3.11-slim

WORKDIR /app

COPY ./requirements.txt .

RUN pip install -r requirements.txt

COPY . .

EXPOSE 5000

# Start the Flask app
CMD ["python", "app.py"]
