# 🎯 HangMaster AI — Premium Hangman Game

<p align="center">

### 🧠 A Modern, Interactive & Feature-Rich Hangman Web Game

A production-quality full-stack Hangman game built with **Python Flask, Jinja2, HTML, CSS and JavaScript**, featuring multiple categories, difficulty levels, game modes, hints, XP, achievements, combo streaks, leaderboard and a premium neon glassmorphism interface.

</p>

<p align="center">

![Python](https://img.shields.io/badge/Python-3.x-blue?logo=python)
![Flask](https://img.shields.io/badge/Flask-Web%20Framework-black?logo=flask)
![Jinja2](https://img.shields.io/badge/Jinja2-Template%20Engine-red?logo=jinja)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)
![License](https://img.shields.io/badge/License-MIT-green)

</p>

---

# 🌟 Project Overview

**HangMaster AI** is a modern, interactive Hangman web application designed to transform the classic word-guessing game into an engaging gaming experience.

The application combines a **Python Flask backend** with a responsive frontend using **HTML, CSS, JavaScript and Jinja2 templates**.

The game includes multiple categories, difficulty levels, game modes, countdown timers, hints, scoring, combo streaks, XP progression, achievements, player statistics and a local leaderboard.

### 🎯 What makes HangMaster AI special?

* 🎮 Multiple gameplay modes
* 🧠 176 curated words with hints
* 🗂️ 8 different categories
* ⚡ 3 difficulty levels
* ⏱️ Countdown-based gameplay
* 💡 Hint and free letter reveal system
* 🔥 Combo streak system
* ⭐ XP and level progression
* 🏆 Unlockable achievements
* 🏅 Local leaderboard
* 👤 Player profile statistics
* 🔊 Web Audio based sound effects
* 📱 Responsive design
* 🌈 Neon glassmorphism UI

---

# 🖼️ Screenshots

---

## 🏠 1. Landing Page

**<img width="1346" height="649" alt="image" src="https://github.com/user-attachments/assets/9e2513f6-5d21-4b34-91c1-75ba4ad7d18a" />
**

Take a screenshot of the **main/landing page before starting the game**.

The screenshot should preferably show:

* HangMaster AI title
* Hero section
* Categories
* Difficulty selection
* Game setup/start section

### Screenshot:

<p align="center">
  <img src="docs/screenshot-home.png" width="900" alt="HangMaster AI Landing Page">
</p>

---

## 🎮 2. Gameplay Screen

**<img width="1352" height="648" alt="image" src="https://github.com/user-attachments/assets/f6bc167f-ba48-4f57-8366-050a5eb1393f" />
**

Start a game and take a screenshot while the game is running.

Try to capture:

* Hidden word
* Category
* Timer
* Lives
* Keyboard
* Hint button
* Hangman illustration
* Score/game information


### Screenshot:

<p align="center">
  <img src="docs/screenshot-game.png" width="900" alt="HangMaster AI Gameplay">
</p>

---

## 🏆 3. Result / Score Screen

**<img width="1296" height="649" alt="image" src="https://github.com/user-attachments/assets/6b25a307-4cfd-4031-b24a-226bff4c87ac" />
**

Complete a game and capture the **result screen**.

Preferably show:

* Final score
* Word
* Time
* Combo
* XP
* Achievement
* Win/loss message
* Play Again option

### Screenshot:

<p align="center">
  <img src="docs/screenshot-result.png" width="900" alt="HangMaster AI Result Screen">
</p>

---

# ✨ Features

| 🎮 Feature      | 📝 Description                                                                 |
| --------------- | ------------------------------------------------------------------------------ |
| 🗂️ Categories  | Technology, Programming, Animals, Countries, Movies, Sports, Space and Science |
| 🧠 Word Bank    | 176 curated words with hints                                                   |
| 🎯 Difficulty   | Easy, Medium and Hard                                                          |
| 🎲 Game Modes   | Classic, Daily Challenge, Lucky Word and Mystery Category                      |
| ⌨️ Controls     | On-screen alphabet and physical keyboard support                               |
| ❤️ Lives        | Six wrong guesses before the round ends                                        |
| ⏱️ Timer        | Countdown timer based on difficulty                                            |
| 💡 Helpers      | Hint, free letter reveal, skip and restart                                     |
| 🔥 Combo        | Consecutive wins increase the combo system                                     |
| ⭐ XP System     | Earn XP and progress through levels                                            |
| 🏆 Achievements | Unlock achievements while playing                                              |
| 🏅 Leaderboard  | Track top 10 local scores                                                      |
| 👤 Profile      | Games played, wins, losses, accuracy and best streak                           |
| 🔊 Sound        | Web Audio based click, correct, wrong, win and lose sounds                     |
| 📱 Responsive   | Designed for desktop and mobile screens                                        |
| 🌈 UI           | Neon glassmorphism inspired interface                                          |

---

# 🎮 Game Modes

| Mode               | Description                            |
| ------------------ | -------------------------------------- |
| 🏁 Classic         | Standard Hangman gameplay              |
| 📅 Daily Challenge | Daily gameplay with a +25% score bonus |
| 🍀 Lucky Word      | Special mode with a +50% score bonus   |
| ❓ Mystery Category | Category is revealed during gameplay   |

---

# 🎯 Difficulty Levels

| Difficulty |        Time | Hints | Word Type    |
| ---------- | ----------: | ----: | ------------ |
| 🟢 Easy    | 120 seconds |     3 | Short words  |
| 🟡 Medium  |  90 seconds |     2 | Medium words |
| 🔴 Hard    |  60 seconds |     1 | Long words   |

---

# 🧮 Scoring System

The final score is calculated using:

* Word length
* Difficulty
* Remaining lives
* Remaining time
* Combo streak
* Hints used
* Game mode bonus

### Formula

```text
base = word_length × 12 × difficulty_multiplier

difficulty_multiplier:
Easy   = 1.0
Medium = 1.6
Hard   = 2.4

lives  = lives_remaining × 40
time   = seconds_remaining × 2.5
combo  = min(streak, 10) × 35
penalty = hints_used × 45

subtotal = max(
    0,
    base + lives + time + combo - penalty
)

mode_bonus:
Daily Challenge = 25%
Lucky Word      = 50%
Classic         = 0%

total = subtotal + mode_bonus
```

---

# 🛠️ Technology Stack

## Backend

* 🐍 Python
* 🌶️ Flask
* 🧩 Jinja2

## Frontend

* HTML5
* CSS3
* JavaScript
* SVG

## Tools & Deployment

* Git
* GitHub
* Gunicorn
* Render
* Railway
* PythonAnywhere

---

# 🏗️ Application Architecture

```text
┌──────────────────────────────┐
│        User / Browser        │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│ HTML + CSS + JavaScript      │
│ UI / Timer / Controls        │
└──────────────┬───────────────┘
               │
               │ HTTP / JSON
               ▼
┌──────────────────────────────┐
│        Flask Backend         │
│ Routes + Sessions + APIs     │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│        game_data.py          │
│ Words / Hints / Rules / Data │
└──────────────────────────────┘
```

---

# 📁 Project Structure

```text
HangMaster/
│
├── docs/
│   ├── screenshot-home.png
│   ├── screenshot-game.png
│   ├── screenshot-result.png
│   ├── screenshot-leaderboard.png
│   └── screenshot-mobile.png
│
├── app.py
├── game_data.py
├── requirements.txt
├── Procfile
├── LICENSE
├── README.md
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   └── script.js
│   │
│   ├── images/
│   │   └── favicon.svg
│   │
│   └── sounds/
│       └── README.md
│
└── templates/
    ├── base.html
    ├── index.html
    ├── game.html
    ├── result.html
    ├── about.html
    ├── contact.html
    ├── privacy.html
    └── 404.html
```

---

# 🔌 Application Routes

| Method   | Route          | Purpose                  |
| -------- | -------------- | ------------------------ |
| GET      | `/`            | Landing page             |
| GET/POST | `/game`        | Start or resume a game   |
| GET      | `/result`      | Display result and score |
| GET      | `/about`       | Project information      |
| GET/POST | `/contact`     | Feedback form            |
| GET      | `/privacy`     | Privacy policy           |
| POST     | `/api/guess`   | Submit a guessed letter  |
| POST     | `/api/hint`    | Use a hint               |
| POST     | `/api/reveal`  | Reveal a free letter     |
| POST     | `/api/skip`    | Skip the current word    |
| POST     | `/api/timeout` | Handle timer expiration  |
| GET      | `/api/state`   | Get current game state   |

---

# 🔐 Game Security

The secret word is **never sent to the browser while a round is active**.

The browser only receives the masked word.

For example:

```text
P _ T H _ N
```

instead of:

```text
PYTHON
```

This prevents the complete answer from being exposed through browser developer tools during an active game.

---

# 🔊 Sound System

HangMaster AI uses the **Web Audio API** to generate game sounds dynamically.

No binary audio files are required for:

* Click sounds
* Correct guess
* Wrong guess
* Win
* Lose
* Ambient effects

This keeps the project lightweight while still providing interactive audio feedback.

---

# ⚙️ Installation

Clone the CodeAlpha repository:

```bash
git clone <your-repository-url>
```

Move into the HangMaster project:

```bash
cd "codealpha_tasks/Task 1/HangMaster"
```

Create a virtual environment:

```bash
python -m venv .venv
```

### Windows

```bash
.venv\Scripts\activate
```

### macOS / Linux

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

---

# ▶️ Run the Application

Start the Flask application:

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

---

# 🔐 Environment Variables

For production environments, configure a secure secret key.

Example:

```text
SECRET_KEY=your-secure-secret-key
PORT=5000
```

> ⚠️ Never upload your real `.env` file or secret keys to GitHub.

---

# 🚀 Deployment

## Render / Railway

1. Push the project to GitHub.
2. Create a new Web Service.
3. Select the HangMaster project folder.
4. Build command:

```bash
pip install -r requirements.txt
```

5. Start command:

```bash
gunicorn app:app
```

6. Add the `SECRET_KEY` as an environment variable.

---

# 🐍 PythonAnywhere

1. Upload the HangMaster project.
2. Create a Python virtual environment.
3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Configure the WSGI application to import the Flask `app`.
5. Configure the `/static/` mapping.

---

# 🔭 Future Improvements

The following features can be added in future versions:

* 🌐 Multiplayer duels using WebSockets
* 🗄️ Server-side leaderboard
* 👤 User accounts and authentication
* 🤖 AI-generated hints
* 📚 Dynamically expanded word bank
* 🌍 Multiple language support
* ♿ Improved accessibility
* 📱 Progressive Web App support
* 📴 Offline gameplay

---

# 📌 Project Highlights

### 🎯 Gameplay

Fast-paced Hangman gameplay with timers, lives, hints and multiple game modes.

### 🔥 Progression

Players can build combo streaks, earn XP and unlock achievements.

### 🏆 Competition

A local leaderboard allows players to track their best scores.

### 🎨 Design

The application uses a modern neon glassmorphism-inspired interface with animations and responsive layouts.

### 🔒 Security

The secret word remains server-side during active gameplay instead of being exposed directly to the browser.

---

# 📄 License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for details.

---

<p align="center">

### 🎮 Built with Python, Flask & JavaScript

**HangMaster AI — Guess. Score. Conquer. 🏆**

</p>
