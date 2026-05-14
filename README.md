# Trinethra Analyzer — DeepThought Supervisor Feedback AI

An AI-assisted grading tool that analyzes supervisor transcripts, extracts behavioral evidence, and generates structured performance reviews for DeepThought Fellows. 

Built for the **DeepThought Software Developer Internship** assignment.

---

## 🚀 Setup Instructions

**Prerequisites:** You must have [Node.js](https://nodejs.org/) and [Ollama](https://ollama.com/) installed on your machine.

### 1. Start Ollama & Pull the Model
Open a terminal and pull the required local model:
\`\`\`bash
ollama pull llama3.2
\`\`\`
*(Ensure the Ollama application is running in the background before proceeding).*

### 2. Start the Backend (Node.js/Express)
Open a new terminal window:
\`\`\`bash
cd backend
npm install
node server.js
\`\`\`
*The server will start on `http://localhost:3000`.*

### 3. Start the Frontend (React/Vite)
Open a third terminal window:
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`
*The app will open in your browser at `http://localhost:5173`.*

---

## 🧠 AI Integration Details

### Model Chosen: `llama3.2`
I chose **Llama 3.2 (3B)** because it strikes the perfect balance between reasoning capabilities and local hardware performance. It is lightweight enough to run rapidly on a standard machine without timing out, yet sophisticated enough to understand complex system prompts, XML boundaries, and strict JSON schema instructions.

### Architecture Overview
This project uses a decoupled **React (Frontend)** and **Node.js/Express (Backend)** monorepo structure. 
1. **Frontend:** Provides a clean, non-technical UI for the psychology intern, featuring interactive evidence highlighting and an editable draft mode.
2. **Backend Engine:** Intercepts the transcript and acts as a "Prompt Compiler." It injects the `rubric.json` data, KPI definitions, and specific domain logic (e.g., "The Survivability Test", "Presence Bias") into an XML-tagged system prompt.
3. **Validation Layer:** The backend sends the prompt to the local Ollama instance (`http://localhost:11434`), intercepts the raw output, sanitizes the markdown, and strictly validates the JSON shape using **Zod** before sending it to the client.

---

## 🛠️ Design Challenges Tackled

### Challenge 1: One Prompt or Many?
**Approach: One Massive XML-Tagged Prompt.**
Making multiple calls to the LLM (e.g., one for evidence, one for gaps) takes too long for a 10-minute transcript workflow and strips the model of holistic context (it needs the evidence to accurately generate the score). I solved the context-window confusion by using **XML-style tags** (`<role>`, `<domain_knowledge>`, `<output_format>`) inside a single large prompt. This creates strict boundaries that local models respect, allowing the AI to process the entire rubric and transcript in one pass with high accuracy.

### Challenge 2: Structured Output Reliability
**Approach: Zod Schema Validation & Data Sanitization.**
Local models occasionally hallucinate keys, drop nested objects (like `targetGap` in follow-up questions), or return arbitrary strings instead of Enums. To guarantee absolute reliability:
1. **JSON Parsing Utility:** I wrote a custom parser using regex to strip conversational filler and markdown (` ```json `) blocks.
2. **Zod Validation:** I integrated the `zod` library on the Node backend. If Ollama drops a required key or hallucinates an invalid KPI, Zod automatically strips the bad data and injects safe default fallbacks *before* the API responds. The React app never crashes.

---

## ✨ Standout Product Features Implemented

Beyond the core requirements, I built several features to enhance the "Psychology Intern" UX:
* **Interactive Quote Highlighting:** Clicking any extracted quote in the analysis card automatically highlights and scrolls to that exact text inside the raw transcript textarea.
* **Human-in-the-Loop "Edit Mode":** The UI is not just a read-only dashboard. Interns can click "Edit Draft" to manually adjust the AI's score, rewrite justifications, or delete hallucinated evidence before finalization.
* **Vector-Perfect PDF Exports:** Engineered a custom `@media print` CSS stylesheet that hooks into the browser's native print API to generate lightweight, perfectly formatted, searchable PDFs, bypassing issues with external rendering libraries.

---

## 🔮 Future Improvements (With More Time)

1. **Database Integration:** Connect the backend to PostgreSQL or MongoDB (aligning with DeepThought's production stack) to save transcript histories and track Fellow progress over time.
2. **Batch Processing:** Allow interns to upload multiple transcripts at once (or audio files processed via a local Whisper model) and queue them for Ollama to process in the background.
3. **Advanced RAG for Prior Context:** If evaluating a Fellow in "Month 3," the prompt should automatically pull in the gaps/questions identified in "Month 2" to see if the supervisor noticed improvements.