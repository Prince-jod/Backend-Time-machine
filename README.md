# 🚀 AI Backend Time Machine

AI Backend Time Machine is an AI-powered developer tool that helps developers analyze application logs, detect errors, identify possible root causes, and get suggested solutions.

It also includes a VS Code extension that analyzes code in real time using ESLint and Google Gemini AI.

## ✨ Features

### 🖥️ Web Application
- User registration and login.
- Secure authentication using JWT.
- Upload application log files (`.log` and `.txt`).
- AI-powered log analysis.
- Error detection and incident grouping.
- Root cause analysis with suggested fixes.
- Investigation history.
- Dashboard with error statistics.

### ⚡ VS Code Extension
- Real-time JavaScript and TypeScript code analysis.
- ESLint-based static code analysis.
- AI-powered code suggestions using Gemini.
- VS Code diagnostics.
- Quick Fix support.
- Protection against analyzing sensitive files.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- ESLint

### AI Integration
- Google Gemini AI

### VS Code Extension
- TypeScript
- VS Code Extension API
- ESLint

## 📁 Project Structure

```text
Backend-Time-machine/
│
├── backend/
│   ├── src/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── middleware/
│   └── services/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── vscode-extension/
│   └── ai-backend-time-machine/
│       ├── src/
│       ├── out/
│       ├── package.json
│       └── README.md
│
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Prince-jod/Backend-Time-machine.git
```

```bash
cd Backend-Time-machine
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

### 4. VS Code Extension Setup

Navigate to:

```bash
cd vscode-extension/ai-backend-time-machine
```

Install dependencies:

```bash
npm install
```

Compile the extension:

```bash
npm run compile
```

Package the extension:

```bash
npx vsce package
```

Install the generated `.vsix` file in VS Code using:

```bash
code --install-extension ai-backend-time-machine-0.0.1.vsix
```

**Note:** The extension requires the backend to be running and configured with the correct API URL.

## 🔐 Security

- JWT-based authentication.
- Password hashing.
- Protected API routes.
- User-specific investigation records.
- Sensitive file protection in the VS Code extension.
- Environment variables for API keys and database credentials.

## 🎯 Project Goal

The goal of AI Backend Time Machine is to make debugging easier by combining traditional static code analysis with AI-powered log investigation and code suggestions.

## 👨‍💻 Author

**Prince Baghel**

GitHub: [@Prince-jod](https://github.com/Prince-jod)

---

## 📄 License

This project is licensed under the MIT License.
