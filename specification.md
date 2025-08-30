# Project Specification: Local LLM Workshop

## 1. Introduction

### 1.1. Purpose

This document provides a detailed technical specification for the Local LLM Workshop project. It describes the system architecture, components, functionalities, and deployment procedures.

### 1.2. Scope

The project is a workshop environment for demonstrating and experimenting with local Large Language Models (LLMs). It includes a web-based chatbot, a Retrieval Augmented Generation (RAG) system, and various scripts for managing data and the environment.

## 2. System Architecture

The system is composed of the following components:

*   **Frontend:** A web-based user interface for the chatbot.
*   **Backend:** A server that handles user requests, interacts with the RAG system, and serves the frontend.
*   **RAG System:** A service that provides context-aware answers by retrieving information from a local knowledge base.
*   **Database:** A SQLite database containing world population data.

### 2.1. High-Level Architecture

The user interacts with the frontend, which sends requests to the backend. The backend then queries the RAG system to get an answer and returns it to the frontend. The RAG system uses a local knowledge base (text files and a database) to generate answers.

## 3. Functional Requirements

### 3.1. Chatbot Interaction

*   The user shall be able to send a message to the chatbot through a web interface.
*   The chatbot shall respond to the user's message with a relevant answer.
*   The chatbot shall be able to answer questions about world population data.
*   The chatbot shall indicate when it is processing a request.

### 3.2. Setup and Deployment

*   The project shall provide clear instructions for setting up the environment.
*   The project shall provide scripts for creating the database and installing dependencies.

## 4. Component Specifications

### 4.1. Frontend

*   **Technologies:** HTML, CSS, JavaScript
*   **Files:** `index.html`, `public/index.html`, `app.js`
*   **UI:** The user interface consists of a chat history display and a text input for sending messages.
*   **API Interactions:** The frontend communicates with the backend via HTTP requests to the `/chat` endpoint.

### 4.2. Backend

The project provides two backend implementations:

*   **Node.js with Express:**
    *   **File:** `server.js`
    *   **Dependencies:** `express`, `csv-parser`, `@google/generative-ai`, `dotenv`
    *   **API Endpoints:**
        *   `GET /api/data`: Returns the world population data in JSON format.
        *   `POST /api/query`: Receives a question from the user, queries the Gemini API, and returns an answer.
*   **Python with Flask:**
    *   **File:** `server.py`
    *   **Dependencies:** `Flask`, `google-generativeai`
    *   **API Endpoints:**
        *   `POST /chat`: Receives a question from the user, queries the Gemini API with context from a local text file, and returns an answer.

### 4.3. RAG System

The RAG system is implemented in two ways:

*   **Ollama RAG (`rag.py`):**
    *   Uses the Ollama platform to run local models like `phi3`.
    *   Embeddings are generated using `nomic-embed-text` or `mxbai-embed-large`.
    *   The script reads text files from the `./data` directory, chunks them, and creates a vector index.
    *   The index is saved to `rag_index.pkl`.
*   **Gemini RAG (`rag_gemini.py`):**
    *   Uses the Google Gemini API for generation (`gemini-1.5-flash`) and embeddings (`text-embedding-004`).
    *   The functionality is similar to the Ollama RAG, but it uses the Gemini API instead of local models.

### 4.4. Database

*   **Technology:** SQLite
*   **File:** `world_population.db`
*   **Schema:** The database contains a single table named `world_population` with the same schema as the `world_population.csv` file.
*   **Creation:** The database is created by running the `create_db.py` script.

## 5. Deployment and Setup

### 5.1. Prerequisites

*   Python 3.7+
*   Node.js and npm
*   Ollama
*   A Google Gemini API key

### 5.2. Installation

1.  Clone the repository.
2.  Install Python dependencies: `pip install -r requirements.txt` (Note: a `requirements.txt` file is not provided, but can be created from the imports in the Python files).
3.  Install Node.js dependencies: `npm install`.
4.  Set up the Gemini API key as an environment variable: `export GEMINI_API_KEY="YOUR_API_KEY"`.
5.  Create the database: `python create_db.py`.

### 5.3. Running the Application

*   **Node.js backend:** `node server.js`
*   **Python backend:** `python server.py`

## 6. To-Do and Future Improvements

The `todo.md` file lists several potential improvements for the project, including:

*   Refining the chatbot's data handling and UI.
*   Adding more robust error handling.
*   Containerizing the application with Docker.
