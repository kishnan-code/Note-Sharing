# Deployment Guide

This guide explains how to deploy the application using a Docker image from a registry (like Docker Hub).

## Prerequisites

1.  Docker and Docker Compose installed on the target machine.
2.  A Docker Hub account (or other registry).
3.  The application image pushed to the registry.

## Step 1: Build and Push the Image

On your development machine (where the code is):

1.  **Login to Docker Hub:**
    ```bash
    docker login
    ```

2.  **Build the image:**
    Replace `yourusername` with your actual Docker Hub username.
    ```bash
    docker build -t yourusername/student-teacher-notes:latest .
    ```

3.  **Push the image:**
    ```bash
    docker push yourusername/student-teacher-notes:latest
    ```

## Step 2: Deploy on Server

On your production server (or wherever you want to deploy):

1.  **Copy Configuration Files:**
    Copy the following files to your server:
    - `docker-compose.prod.yml`
    - `.env` (Make sure this contains your production `MONGO_URI` and `JWT_SECRET`)

2.  **Update Image Name:**
    Open `docker-compose.prod.yml` and replace `yourusername/student-teacher-notes:latest` with the actual image name you pushed.

3.  **Run the Application:**
    Run the following command to pull the image and start the container:
    ```bash
    docker-compose -f docker-compose.prod.yml up -d
    ```

4.  **Verify:**
    The application should now be running on port 3000.
    ```bash
    docker-compose -f docker-compose.prod.yml ps
    ```

## Updates

To deploy a new version:
1.  Make changes and push a new image tag (Step 1).
2.  On the server, pull the new image:
    ```bash
    docker-compose -f docker-compose.prod.yml pull
    ```
3.  Restart the container:
    ```bash
    docker-compose -f docker-compose.prod.yml up -d
    ```
