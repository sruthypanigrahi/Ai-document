# Use a minimal Python image
FROM python:3.10-slim

# Set the working directory inside the container
WORKDIR /app

# Copy the FastAPI app code
COPY app /app/app

# Copy the requirements file
COPY requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Run the app
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
