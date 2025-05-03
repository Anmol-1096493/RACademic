FROM python:3.9-slim

# Set the working directory
WORKDIR /app

# Install dependencies to leverage Docker cache
COPY requirements.txt .
RUN pip install --upgrade pip && pip install -r requirements.txt

# Copy the app code
COPY ../.. .

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]

# Expose port 5000 (Flask default)
EXPOSE 5000

# Set environment variables (if needed)
ENV FLASK_RUN_HOST=0.0.0.0
ENV FLASK_RUN_PORT=5000

# Start the Flask app
CMD ["python", "app.py"]
