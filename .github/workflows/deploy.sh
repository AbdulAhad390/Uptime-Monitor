name: CI/CD to AWS ECS

on:
  push:
    branches: ["main", "Dev", "devops"]

jobs:
  deploy:
    name: Build & Deploy to AWS ECS
    runs-on: self-hosted

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

    #   - name: Set up Docker Buildx
    #     uses: docker/setup-buildx-action@v3
        
      - name: Build & push backend image
        run: |
          cd backend
          docker build -t ahadsaleem276/uptime-backend:latest .
          # docker push ahadsaleem276/uptime-backend:latest

      - name: Build & push frontend image
        run: |
          cd Frontend
          chmod +x vite.config.js
          docker build -t ahadsaleem276/uptime-frontend:latest .
          # docker push ahadsaleem276/uptime-frontend:latest
