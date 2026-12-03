# SYRA — Your AI Universe

**Learn. Create. Grow. Explore. Think.**

A cross-platform AI-powered universe designed to bring learning, creativity, personal growth, future technology, and critical thinking together in one interactive experience.

SYRA is organised into five worlds:

1. **LEARN** — Discover knowledge and understand new concepts.
2. **CREATE** — Develop stories, projects, coding ideas, and creative work.
3. **GROW** — Explore confidence, habits, communication, and personal goals.
4. **FUTURE LAB** — Discover AI, robotics, coding, entrepreneurship, and emerging technologies.
5. **THINK LAB** — Develop reasoning, problem-solving, logic, and critical thinking.

SYRA is built with React, Vite, Node.js, Express, Three.js, and Ollama.

This guide explains how to install, run, test, record, and deploy SYRA on both Windows and macOS.

---

# 1. PROJECT REQUIREMENTS

You need:

- Windows 10/11 or a supported version of macOS.
- Node.js 20 LTS or newer.
- npm.
- Ollama.
- The SYRA source-code folder.
- An internet connection for downloading software and the AI model.
- Visual Studio Code (recommended).

The local development setup uses Ollama for AI inference. No paid AI API is required for local development.

**Note:** AI model performance depends on your computer's available memory, processor, and hardware.

# 2. DOWNLOAD THE REQUIRED SOFTWARE

## Node.js

Download the LTS version:

https://nodejs.org/

Install it using the installer for your operating system.

## Ollama

Download:

https://ollama.com/download

Choose the Windows or macOS version.

## Visual Studio Code

Download:

https://code.visualstudio.com/

## Git

Download:

https://git-scm.com/downloads

Git is used to store and manage the project source code through GitHub.

# 3. CHECK YOUR INSTALLATION

## Windows

Open PowerShell.

Check Node.js:

```powershell
node -v
```

Check npm:

```powershell
npm -v
```

Check Ollama:

```powershell
ollama --version
```

Check Git:

```powershell
git --version
```

## macOS

Open Terminal.

Check Node.js:

```bash
node -v
```

Check npm:

```bash
npm -v
```

Check Ollama:

```bash
ollama --version
```

Check Git:

```bash
git --version
```

If the commands display version numbers, the relevant software is installed.

# 4. INSTALL THE AI MODEL

SYRA uses Ollama to run its local AI model.

Open PowerShell on Windows or Terminal on macOS.

Download the model:

```bash
ollama pull gemma4:e2b
```

Wait for the download to finish.

Check the installed model:

```bash
ollama list
```

You should see:

```text
gemma4:e2b
```

Test the model:

```bash
ollama run gemma4:e2b
```

Enter:

```text
Explain artificial intelligence in simple terms.
```

The model should respond.

To exit the conversation:

```text
/bye
```

Ollama normally runs as a background service after installation. If it is not running, start it:

```bash
ollama serve
```

If you receive an address-already-in-use message, Ollama may already be running. Do not start a second instance.

# 5. PROJECT STRUCTURE

The project contains two main applications.

```text
SYRA_Championship_Complete/
│
├── client/
│   ├── public/
│   │   ├── images/
│   │   └── models/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── styles.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── server/
│   ├── index.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── README.md
├── .gitignore
└── render.yaml
```

**Frontend:** React and Vite.

**Backend:** Node.js and Express.

**AI model:** Ollama with Gemma.

**Avatar:** SYRA's visual character experience.

**Communication:** The frontend communicates with the backend using the `/api/chat` endpoint.

# 6. EXTRACT AND OPEN THE PROJECT

1. Download the SYRA project ZIP.
2. Extract the ZIP into a folder.
3. Open Visual Studio Code.
4. Select File → Open Folder.
5. Select `SYRA_Championship_Complete`.
6. Open Terminal → New Terminal.

You should see the main project folder.

## Windows: Open the project in PowerShell

You can also open PowerShell and navigate to the project:

```powershell
cd "C:\Users\YOUR_USERNAME\Desktop\SYRA_Championship_Complete"
```

Replace the example path with your actual folder location.

## macOS: Open the project in Terminal

```bash
cd "/Users/YOUR_USERNAME/Desktop/SYRA_Championship_Complete"
```

Replace the example path with your actual folder location.

**Tip:** You can type `cd `, drag the project folder from File Explorer or Finder into the terminal, and press Enter. This avoids typing the full path.

# 7. CONFIGURE THE BACKEND

The backend handles AI requests and communicates with Ollama.

Open the first terminal.

Navigate into the server folder:

```bash
cd server
```

## Windows PowerShell

Create the environment file:

```powershell
Copy-Item .env.example .env
```

## macOS Terminal

```bash
cp .env.example .env
```

Open `server/.env` in Visual Studio Code.

For local development, use:

```env
PORT=3001
AI_API_URL=http://localhost:11434/v1/chat/completions
AI_API_KEY=ollama
AI_MODEL=gemma4:e2b
CLIENT_ORIGIN=http://localhost:5173
```

Save the file.

Install backend dependencies:

```bash
npm install
```

Start the backend:

```bash
npm run dev
```

Keep this terminal open.

The backend should run on port 3001.

## Test the backend

Open a browser and visit:

http://localhost:3001/api/health

The health endpoint should return a successful response.

# 8. CONFIGURE THE FRONTEND

Open a second terminal.

Navigate to the client folder from the main project directory:

```bash
cd client
```

## Windows PowerShell

Create the environment file:

```powershell
Copy-Item .env.example .env
```

## macOS Terminal

```bash
cp .env.example .env
```

Open `client/.env`.

Set:

```env
VITE_API_BASE_URL=http://localhost:3001
```

Save the file.

Install frontend dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Vite should display a local development address.

Open:

http://localhost:5173

**SYRA is now running locally.**

Keep both terminals open while using the application.

# 9. HOW TO START SYRA AFTER THE FIRST INSTALLATION

You only need to install dependencies once, unless the project dependencies change.

Make sure Ollama is running.

## Windows

Open PowerShell window 1:

```powershell
cd "C:\path\to\SYRA_Championship_Complete\server"
npm run dev
```

Open PowerShell window 2:

```powershell
cd "C:\path\to\SYRA_Championship_Complete\client"
npm run dev
```

## macOS

Open Terminal window 1:

```bash
cd "/path/to/SYRA_Championship_Complete/server"
npm run dev
```

Open Terminal window 2:

```bash
cd "/path/to/SYRA_Championship_Complete/client"
npm run dev
```

Open:

http://localhost:5173

# 10. HOW TO STOP SYRA

In both frontend and backend terminals, press:

```text
Control + C
```

This stops the development servers.

Ollama may continue running in the background.

# 11. TEST ALL FIVE WORLDS

Before recording the championship videos, test every world.

## LEARN

Test:

```text
Explain artificial intelligence in simple terms, with an everyday example.
```

Check that SYRA gives an understandable explanation.

## CREATE

Test:

```text
Help me create an original story about a robot discovering a new planet.
```

Check that SYRA generates creative content.

## GROW

Test:

```text
Give me three practical ways to build confidence when speaking in front of people.
```

Check that SYRA provides practical suggestions.

## FUTURE LAB

Test:

```text
Give me an interesting beginner project using artificial intelligence.
```

Check that SYRA provides a useful technology-related answer.

## THINK LAB

Test:

```text
Give me a short logic puzzle and let me solve it.
```

Check that SYRA provides a reasoning challenge.

## Voice interaction

Test:

- Start voice input.
- Speak a question.
- Check whether SYRA receives it.
- Check whether SYRA speaks its response.
- Check the avatar's speaking state.

Only demonstrate features that work reliably.

# 12. TROUBLESHOOTING

## Node.js command not found

Download and install Node.js:

https://nodejs.org/

Restart your terminal and check:

```bash
node -v
npm -v
```

## Ollama command not found

Install Ollama:

https://ollama.com/download

Restart your terminal and check:

```bash
ollama --version
```

## AI model not found

Run:

```bash
ollama pull gemma4:e2b
```

Then:

```bash
ollama list
```

## Backend cannot connect to Ollama

Check whether Ollama is running.

Run:

```bash
ollama list
```

Test its local API:

```bash
curl http://localhost:11434/api/tags
```

Check the backend `.env`:

```env
AI_API_URL=http://localhost:11434/v1/chat/completions
AI_API_KEY=ollama
AI_MODEL=gemma4:e2b
```

Restart the backend after changing environment settings.

## Frontend cannot connect to backend

Visit:

http://localhost:3001/api/health

Check the frontend `.env`:

```env
VITE_API_BASE_URL=http://localhost:3001
```

Restart the frontend after changing environment settings.

## Port already in use

Another application may already be using the required port.

Stop the existing development server using Control + C before starting it again.

## Dependencies missing

Navigate into the relevant folder and run:

```bash
npm install
```

Then restart the application.

## PowerShell does not allow a script to run

If PowerShell reports that `npm.ps1` cannot run because script execution is restricted, use:

```powershell
npm.cmd install
npm.cmd run dev
```

Alternatively, use Command Prompt instead of PowerShell.

# 13. SCREEN RECORDING ON WINDOWS

Windows includes a built-in recording option.

Press:

```text
Windows + G
```

Open the Capture panel.

Choose the recording option and start recording.

You can also use:

```text
Windows + Alt + R
```

to start or stop recording with Xbox Game Bar when supported.

Check your microphone settings before recording.

Recordings are normally saved in:

```text
Videos\Captures
```

For full desktop or file-window recording, use a suitable screen recorder such as OBS Studio:

https://obsproject.com/

# 14. SCREEN RECORDING ON macOS

macOS includes a built-in screen recorder.

Press:

```text
Command + Shift + 5
```

Choose:

- Record Entire Screen.
- Record Selected Portion.

Select your microphone under Options if you want to record narration.

Click Record.

To stop, click the Stop icon in the menu bar.

The recording normally saves to the Desktop unless you choose another location.

# 15. CHAMPIONSHIP VIDEO 1 — TWO-MINUTE DEMO

Suggested file name:

```text
SYRA_Demo_2_Minutes.mp4
```

Purpose:

Demonstrate the actual working SYRA prototype.

Suggested timeline:

| Time | Demonstration |
|---|---|
| 0:00–0:10 | SYRA introduction |
| 0:10–0:30 | LEARN |
| 0:30–0:50 | CREATE |
| 0:50–1:10 | GROW |
| 1:10–1:30 | FUTURE LAB |
| 1:30–1:45 | THINK LAB |
| 1:45–2:00 | Voice and closing |

Show the real application and actual AI responses.

Avoid unnecessary pauses, loading screens, and repeated actions.

# 16. CHAMPIONSHIP VIDEO 2 — SIX-MINUTE PITCH

Suggested file name:

```text
SYRA_Championship_Pitch_6_Minutes.mp4
```

Suggested timeline:

| Time | Section |
|---|---|
| 0:00–0:45 | Introduction |
| 0:45–1:30 | Problem and opportunity |
| 1:30–2:30 | The five SYRA worlds |
| 2:30–3:15 | Technology and experience |
| 3:15–5:15 | Insert the complete two-minute demo |
| 5:15–6:00 | Vision and closing |

Use the same demo footage from Video 1.

The pitch video must include the complete two-minute demonstration.

You can edit the recordings using:

- iMovie on macOS.
- Clipchamp on Windows.
- OBS Studio for screen recording.
- Another video editor of your choice.

# 17. SAVE YOUR CHAMPIONSHIP FILES

Create a folder named:

```text
SYRA_Championship_Submission
```

Organise it as follows:

```text
SYRA_Championship_Submission/
│
├── 01_Project_Source/
│
├── 02_Demo_Video/
│   └── SYRA_Demo_2_Minutes.mp4
│
├── 03_Pitch_Video/
│   └── SYRA_Championship_Pitch_6_Minutes.mp4
│
├── 04_Pitch_Deck/
│
├── 05_README/
│   └── README.md
│
└── 06_Backup/
```

Keep a separate backup of the original project ZIP.

Do not upload `.env` files, API secrets, or `node_modules` to GitHub.

# 18. PUSH SYRA TO GITHUB

GitHub stores the source code and allows you to connect the project to deployment services.

Create an account:

https://github.com/

Create a new repository.

Suggested repository name:

```text
syra-ai-universe
```

Choose Private while preparing the project.

Do not initialise the repository with another README if your project already contains one.

## Check Git installation

Windows PowerShell and macOS Terminal:

```bash
git --version
```

If Git is unavailable, install it:

https://git-scm.com/downloads

## Initialise the project

Open a terminal in the main SYRA project folder.

Run:

```bash
git init
```

Make sure `.gitignore` exists in the project root.

It should contain:

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
build/
.DS_Store
.vscode/
```

Add project files:

```bash
git add .
```

Commit:

```bash
git commit -m "Initial SYRA AI Universe project"
```

Set the main branch:

```bash
git branch -M main
```

Connect your GitHub repository:

```bash
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/syra-ai-universe.git
```

Replace `YOUR-GITHUB-USERNAME` with your actual GitHub username.

Push the code:

```bash
git push -u origin main
```

Your project source code is now stored in GitHub.

Do not commit `.env` files or private credentials.

# 19. PRODUCTION DEPLOYMENT

The project can be deployed as a separate frontend and backend.

Suggested arrangement:

**Frontend:** Vercel.

https://vercel.com/

**Backend:** Render.

https://render.com/

**AI inference:** A publicly accessible AI endpoint.

Important: The local Ollama address:

```text
http://localhost:11434
```

only works on your own computer.

A cloud backend cannot access your computer's `localhost` address.

For production, you need an AI endpoint that the deployed backend can reach.

Possible approaches:

1. Run Ollama on your own computer and securely expose the service through an appropriately secured network connection.
2. Use a compatible hosted inference provider.
3. Host Ollama on a server that you control.

Do not expose an unauthenticated Ollama service directly to the public internet.

A hosted inference provider or server may have usage charges. Check pricing before using it.

## Deploy the backend

1. Sign in to Render.
2. Create a new Web Service.
3. Connect the GitHub repository.
4. Set the Root Directory:

```text
server
```

5. Set the Build Command:

```bash
npm install
```

6. Set the Start Command:

```bash
npm start
```

7. Configure the environment variables:

```env
PORT=3001
AI_API_URL=YOUR_PUBLIC_AI_ENDPOINT
AI_API_KEY=YOUR_AI_API_KEY
AI_MODEL=YOUR_MODEL_NAME
CLIENT_ORIGIN=YOUR_FRONTEND_URL
```

Replace the example values with your actual production settings.

Do not use the local Ollama URL unless the cloud backend can securely reach your Ollama service.

Deploy the backend and copy its public URL.

Test:

```text
https://YOUR-BACKEND-URL/api/health
```

## Deploy the frontend

1. Sign in to Vercel.
2. Import your GitHub repository.
3. Set the Root Directory:

```text
client
```

4. Set the Build Command:

```bash
npm run build
```

5. Set the Output Directory:

```text
dist
```

6. Add the environment variable:

```env
VITE_API_BASE_URL=https://YOUR-BACKEND-URL
```

7. Deploy the frontend.

Copy the public frontend URL.

Return to Render and update:

```env
CLIENT_ORIGIN=YOUR_FRONTEND_URL
```

Restart or redeploy the backend if necessary.

Test the public application.

**Important:** A successful frontend deployment does not automatically mean the AI works. Test an actual AI conversation through the public URL.

# 20. PRODUCTION TEST CHECKLIST

Before sharing the public link:

- [ ] Frontend opens successfully.
- [ ] Backend health endpoint responds.
- [ ] AI requests reach the backend.
- [ ] AI responses appear correctly.
- [ ] LEARN works.
- [ ] CREATE works.
- [ ] GROW works.
- [ ] FUTURE LAB works.
- [ ] THINK LAB works.
- [ ] Voice input works if enabled.
- [ ] Spoken responses work if enabled.
- [ ] Avatar displays correctly.
- [ ] No private credentials are exposed.
- [ ] No browser console errors prevent normal use.
- [ ] Test the application on another device or browser.

# 21. CHAMPIONSHIP SUBMISSION REQUIREMENTS

The championship instructions shared for this project specify:

1. A working AI agent prototype.
2. A pitch deck.
3. A two-minute demo video.
4. A six-minute pitch video containing the two-minute demo.

**Submission portal opening:** 4 December 2026.

**Submission deadline:** 4 January 2027, 11:59 PM GST.

**Grand finale:** 6 May 2027 in Dubai.

Check the official submission portal for final file formats, upload instructions, and any additional requirements.

## Final submission checklist

- [ ] Working SYRA prototype.
- [ ] Complete source code.
- [ ] README documentation.
- [ ] Two-minute demo video.
- [ ] Six-minute pitch video.
- [ ] Pitch deck.
- [ ] Public application link, if requested or available.
- [ ] Test the project before submission.
- [ ] Keep backup copies of all files.

# 22. PROJECT VISION

SYRA is Your AI Universe.

Five worlds. One connected experience.

**LEARN. CREATE. GROW. EXPLORE. THINK.**

Our vision is to create an AI universe where curiosity leads to discovery, ideas become reality, and people can explore their potential through intelligent technology.

**SYRA — Your AI Universe.**
