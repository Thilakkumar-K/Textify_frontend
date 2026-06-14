# Software Requirements Specification (SRS)
## Project Name: Textify - Enterprise RAG Document Intelligence Platform
**Version:** 1.0.0  
**Status:** Final Specification  

---

## 1. Introduction

### 1.1 Purpose
The purpose of this document is to provide a detailed and exhaustive description of the "Textify" application. This specification covers the functional and non-functional requirements, system architecture, data models, and user interface specifications for a Retrieval-Augmented Generation (RAG) system. It is intended for developers, project managers, and stakeholders to ensure a shared understanding of the system's capabilities.

### 1.2 Scope
Textify is a full-stack AI-driven application designed to transform static document repositories into interactive knowledge bases. The system allows users to:
*   Ingest heterogeneous document formats (PDF, DOCX, EML, TXT).
*   Process text through semantic chunking and high-dimensional vector embedding.
*   Query documents using natural language with high-precision retrieval.
*   Interact via a modern, real-time dashboard with source-backed AI responses.
*   The project integrates React (Vite/TS), FastAPI, Supabase, FAISS, and Azure OpenAI.

### 1.3 Definitions, Acronyms, and Abbreviations
*   **RAG (Retrieval-Augmented Generation):** An architectural pattern that optimizes the output of an LLM by referencing an external, authoritative knowledge base before generating a response.
*   **Vector Database:** A specialized database that stores data as high-dimensional vectors, allowing for similarity search based on content meaning rather than keywords.
*   **FAISS (Facebook AI Similarity Search):** A library for efficient similarity search and clustering of dense vectors, utilized here as an in-memory high-performance cache.
*   **LLM (Large Language Model):** AI models like GPT-4 that generate human-like text based on provided context.
*   **Semantic Chunking:** The process of dividing text into segments based on linguistic boundaries (sentences/paragraphs) to preserve meaning.
*   **Top-K Retrieval:** The process of fetching the 'K' most similar document segments relative to a user query.
*   **CORS (Cross-Origin Resource Sharing):** A security mechanism that allows restricted resources on a web page to be requested from another domain.

### 1.4 References
*   IEEE Std 830-1998, IEEE Recommended Practice for Software Requirements Specifications.
*   FastAPI Documentation (https://fastapi.tiangolo.com/)
*   React Documentation (https://reactjs.org/)
*   Azure OpenAI Service Documentation.

---

## 2. Overall Description

### 2.1 Product Perspective
Textify is a standalone intelligent knowledge management system. It acts as an intermediary between unstructured data (files) and structured insight (AI answers). It is designed to be highly modular, allowing the vector engine or the LLM provider to be swapped with minimal architectural changes.

### 2.2 Product Functions
1.  **Unified Ingestion Engine:** Supports multi-part file uploads and URL-based document extraction.
2.  **Automated NLP Pipeline:** Handles text normalization, cleaning, and sentence-level tokenization.
3.  **Vector Sync Service:** Ensures that the in-memory FAISS cache is synchronized with the Supabase persistent vector storage.
4.  **Contextual QA System:** Provides a chat interface that intelligently switches between single-document and multi-document context.
5.  **Evidence-Based Reporting:** Every AI response is accompanied by "Sources" – the exact snippets used to generate the answer.
6.  **Confidence & Reliability Scoring:** Provides a numerical and categorical assessment of the AI's certainty.
7.  **Document Lifecycle Management:** Features to list, view metadata, and delete processed documents.

### 2.3 User Classes and Characteristics
*   **Primary Users (Analysts):** Users who need to extract specific information from hundreds of pages of documentation quickly.
*   **Secondary Users (Legal/Compliance):** Users who require strict source attribution and "grounding" of AI answers in factual documents.
*   **System Administrators:** Technical users who manage API keys, monitor ingestion performance, and handle vector index maintenance.

### 2.4 Operating Environment
*   **Frontend:** Modern browsers (Chrome, Edge, Safari, Firefox).
*   **Backend:** Python 3.9+ running on Linux/Unix environments, optimized for containerization (Docker).
*   **Storage:** Supabase PostgreSQL with `pgvector` or Supabase Object Storage for serialization.
*   **Hardware Constraints:** Backend requires at least 4GB RAM to support the in-memory FAISS index for medium-sized document sets (~100k chunks).

---

## 3. System Architecture

### 3.1 High-Level Architecture (HLD)
The system follows a three-tier architecture:
1.  **Presentation Tier:** React SPA using Tailwind CSS for responsive UI and TanStack Query for state-aware data fetching.
2.  **Logic Tier:** FastAPI server providing RESTful endpoints. Implements the `DocumentProcessor` and `VectorStore` services.
3.  **Data Tier:** 
    *   **Supabase Storage:** Stores raw files and serialized `.npy` embedding files.
    *   **FAISS Index:** In-memory vector index for real-time similarity search.
    *   **Azure OpenAI:** External AI service for embedding generation and chat completions.

### 3.2 Component Breakdown
*   **API Gateway (FastAPI):** Handles routing, authentication headers, and request validation.
*   **Ingestion Pipeline:** 
    *   `ExtractionService`: Uses `PyPDF2` and `python-docx`.
    *   `ChunkingService`: Uses NLTK for sentence-aware splitting.
    *   `EmbeddingService`: Generates 384-dimensional vectors using `all-MiniLM-L6-v2`.
*   **RAG Controller:** Orchestrates the retrieval of context from FAISS and the generation of answers via Azure OpenAI.

---

## 4. Functional Requirements

### 4.1 Document Management & Ingestion (DM)
*   **FR-DM-1:** The system shall support PDF, DOCX, and EML formats.
*   **FR-DM-2:** The system shall extract text while preserving as much structural integrity (paragraphs/lists) as possible.
*   **FR-DM-3:** The system shall implement "Overlapping Chunking" to ensure context is not lost at segment boundaries (Default: 1500 chars window, 200 chars overlap).
*   **FR-DM-4:** The system shall store document metadata (filename, chunk count, timestamp, model ID) in a persistent JSON schema.

### 4.2 Search and Retrieval (SR)
*   **FR-SR-1:** The system shall perform semantic similarity search using Inner Product (IP) distance on normalized vectors.
*   **FR-SR-2:** The system shall allow filtering searches by a specific `document_id`.
*   **FR-SR-3:** The system shall support "Global Search," retrieving the most relevant chunks across all documents in the repository.
*   **FR-SR-4:** The system shall return a similarity score for every retrieved chunk.

### 4.3 AI Chat & Response Generation (AI)
*   **FR-AI-1:** The system shall use Azure OpenAI (GPT-4) to synthesize answers based *only* on the retrieved context.
*   **FR-AI-2:** If the retrieved context does not contain the answer, the system shall respond with a standard "I don't have enough information" message to prevent hallucination.
*   **FR-AI-3:** The system shall support Markdown formatting in responses (tables, code blocks, lists).
*   **FR-AI-4:** The system shall provide citations for every answer, mapping back to the `chunk_id` and `document_id`.

---

## 5. Frontend UI/UX Requirements

### 5.1 Dashboard Layout (UI-DL)
*   **FR-UI-DL-1:** The dashboard shall follow a three-panel vertical split:
    *   **Panel 1 (Left):** Document Browser (320px).
    *   **Panel 2 (Center):** Interactive Chat Interface (Fluid).
    *   **Panel 3 (Right):** Contextual Insights & Source View (320px).
*   **FR-UI-DL-2:** The UI shall implement a "Glassmorphism" theme using `backdrop-blur` and semi-transparent surface colors.

### 5.2 Source Management Panel (UI-SP)
*   **FR-UI-SP-1:** Shall provide a "Select All" toggle for rapid context switching.
*   **FR-UI-SP-2:** Shall display real-time upload progress with a percentage-based visual bar.
*   **FR-UI-SP-3:** Shall show document status (e.g., "Processed", "Failed") and metadata.
*   **FR-UI-SP-4:** Shall support Drag-and-Drop file uploads with a visual drop-zone overlay.

### 5.3 Chat & Interaction (UI-CI)
*   **FR-UI-CI-1:** Chat input shall support multi-line text and "Enter to Send".
*   **FR-UI-CI-2:** AI messages shall be rendered using `react-markdown` with `remark-gfm` for advanced formatting.
*   **FR-UI-CI-3:** AI messages shall include "Confidence Badges" (High/Medium/Low) based on the similarity score and LLM output.
*   **FR-UI-CI-4:** Citation badges shall be clickable, showing a preview of the source text in the Insights panel.

### 5.4 Insights & Global Search Panel (UI-IP)
*   **FR-UI-IP-1:** Shall feature a tabbed interface (Highlights vs. Sources).
*   **FR-UI-IP-2:** The "Sources" tab shall list all chunks retrieved for the current query, sorted by relevance.
*   **FR-UI-IP-3:** Each source card shall display the filename and a preview of the text segment.

---

## 6. Data Requirements

### 6.1 Frontend State Models (TypeScript)
```typescript
interface FileItem {
  document_id: string;
  file_name: string;
  chunks_count: number;
  created_at: number;
  total_characters: number;
  status: 'active' | 'processing' | 'error';
}

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  confidence?: 'high' | 'medium' | 'low';
  citations?: Citation[];
}

interface Citation {
  text: string;
  source_id: string;
  score: number;
}
```

### 6.2 API Interface Specifications
*   `GET /api/v1/documents`: Returns a list of all indexed documents.
*   `POST /api/v1/documents/upload`: Accepts Multipart file, returns `document_id`.
*   `POST /api/v1/hackrx/run`: 
    *   **Input:** `{ document_id: string, questions: string[] }`
    *   **Output:** `{ answers: [{ answer: string, sources: Source[], confidence: number }] }`
*   `POST /api/v1/query/global`:
    *   **Input:** `{ query: string, top_k: number }`
    *   **Output:** `{ answer: string, sources: Source[] }`

---

## 7. Non-Functional Requirements

### 7.1 Performance
*   **NFR-P-1:** Similarity search across 10,000 chunks shall take less than 50ms.
*   **NFR-P-2:** LLM response generation (TTFT - Time To First Token) should be under 2 seconds.
*   **NFR-P-3:** The UI must maintain 60 FPS during list scrolling and animations.

### 7.2 Scalability
*   **NFR-S-1:** The backend shall be stateless to allow horizontal scaling behind a load balancer.
*   **NFR-S-2:** The system shall support up to 50 concurrent users querying the same FAISS index.

### 7.3 Security
*   **NFR-SEC-1:** All API requests must be authenticated via a `Bearer` token in the Authorization header.
*   **NFR-SEC-2:** Environment variables must be used for all secrets (Azure API Keys, Supabase Keys).
*   **NFR-SEC-3:** Input sanitization must be performed on all document text to prevent prompt injection.

### 7.4 Maintainability
*   **NFR-M-1:** Codebase must adhere to ESLint and Prettier standards.
*   **NFR-M-2:** All major services must have TypeScript interfaces or Python Type Hints.

---

## 8. Appendix

### 8.1 Technology Stack Summary
| Category | Technology |
| :--- | :--- |
| **Frontend Framework** | React 18 (TypeScript) |
| **State Management** | TanStack Query v5 |
| **Styling** | Tailwind CSS + shadcn/ui |
| **Backend Framework** | FastAPI (Python) |
| **Vector Index** | FAISS (In-memory) |
| **Database/Storage** | Supabase |
| **Embedding Model** | all-MiniLM-L6-v2 (384d) |
| **LLM Provider** | Azure OpenAI (GPT-4) |
| **Markdown Parsing** | React-Markdown + Remark-GFM |

### 8.2 Design Tokens
*   **Primary Gradient:** `linear-gradient(to right, #4f46e5, #3b82f6)`
*   **Background:** `bg-background` (Slate/Zinc 950)
*   **Text:** `text-foreground` (Gray 50)
*   **Animations:** `transition-bounce`, `animate-fade-in`
