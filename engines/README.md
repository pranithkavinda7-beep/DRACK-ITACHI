# Bot engine integration

This folder is reserved for the two source engines:

- `drack-itachi/` — the small Baileys bot from DRACK-ITACHI-BOT-main.zip
- `ochovoid/` — OCHOVOID V4.0 source

They are intentionally not copied or launched by this starter build. OCHOVOID's main JavaScript files are heavily obfuscated and its dependency list includes unusual packages. Both engines need a static source/dependency review before any Start/Stop/Restart endpoint is enabled.

Keep WhatsApp credentials and session files outside GitHub. Do not commit `.env`, `auth_info/`, `sessions/`, or any credential JSON.
