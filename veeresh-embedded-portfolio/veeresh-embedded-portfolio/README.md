# Veeresh G (Veerabhadreshwar Guggari) — Embedded Engineer Portfolio

A personal portfolio website built with an **Orange, Red, White, and Black** industrial/hardware aesthetic, featuring interactive project filtering, animated section navigation, technical blog diagrams, and direct Gmail contact integration.

## Folder Structure

```text
veeresh-embedded-portfolio/
├── index.html                 # Main entry point & semantic page sections
├── css/
│   └── styles.css             # Custom PCB grid patterns, animations & theme helpers
├── js/
│   └── main.js                # Interactive filtering, modals, typewriter & nav indicator
├── assets/
│   └── images/
│       └── portrait.png       # Transparent anime-style portrait
└── README.md                  # Project documentation
```

## Sections Included

1. **About**: Hero introduction, animated `Embedded Engineer` typewriter title, frameless transparent portrait, direct Connect icons (Gmail, GitHub, LinkedIn, Blogger), and a connected-dots Journey & Positions timeline.
2. **Projects**: Core Skills & Tooling overview, category filter tabs (`All`, `Firmware / RTOS`, `PCB & Hardware`, `IoT / Wireless`), and 6 detailed embedded engineering projects with full **Read More** technical briefs.
3. **Extracurricular**: Leadership & Co-Curricular Activities alongside personal Hobbies (`Travelling`, `Solving Puzzles`, `Cricket`, `Badminton`, `Chess`).
4. **Blogs**: Technical articles on Edge AI, Zephyr RTOS, and Low-Power Wi-Fi with animated SVG architecture diagrams, verified open-source links, and a **Read on Blogger** link.
5. **Gig**: **Online Tutoring** (with an interactive **Career Path** Embedded & IoT guide modal), PCB Design & Bring-Up, Custom Firmware & Drivers, and Protocol & Bug Triage.
6. **Contact & Footer**: Pre-filled Gmail compose form (`veereshguggari002@gmail.com`), copy-email action, social links, copyright notice, and **Privacy Policy** modal.

## Running Locally

Open `index.html` directly in any modern browser, or serve it with a lightweight local server:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deployment

Upload the entire `veeresh-embedded-portfolio/` folder to **GitHub Pages**, **Netlify**, **Vercel**, or **Cloudflare Pages**—no build step is required.
