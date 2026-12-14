const express = require("express");
const session = require("express-session");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
  console.error("SESSION_SECRET must be at least 32 characters.");
  process.exit(1);
}
if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 12) {
  console.error("Set ADMIN_PASSWORD to a unique password with at least 12 characters.");
  process.exit(1);
}

app.disable("x-powered-by");
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:"],
      connectSrc: ["'self'"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: isProduction ? [] : null
    }
  }
}));
app.use(express.urlencoded({ extended: false, limit: "10kb" }));
app.use(express.json({ limit: "10kb" }));

app.use(session({
  name: "drack.sid",
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "strict",
    secure: isProduction,
    maxAge: 1000 * 60 * 60 * 4
  }
  // For production with multiple instances, configure a persistent session store.
}));

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: "Too many login attempts. Try again later."
});

function requireAuth(req, res, next) {
  if (req.session && req.session.authenticated === true) return next();
  return res.status(401).json({ error: "Authentication required." });
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "DRACK-ITACHI", version: "0.1.0" });
});

app.post("/api/login", loginLimiter, (req, res) => {
  const username = String(req.body.username || "");
  const password = String(req.body.password || "");
  const expectedUser = process.env.ADMIN_USERNAME || "admin";

  if (username !== expectedUser || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Invalid username or password." });
  }

  req.session.regenerate((err) => {
    if (err) return res.status(500).json({ error: "Could not create session." });
    req.session.authenticated = true;
    req.session.username = expectedUser;
    return res.json({ ok: true });
  });
});

app.post("/api/logout", requireAuth, (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("drack.sid");
    res.json({ ok: true });
  });
});

app.get("/api/me", requireAuth, (req, res) => {
  res.json({ authenticated: true, username: req.session.username });
});

app.get("/api/dashboard", requireAuth, (_req, res) => {
  // Bot engines are deliberately not started by this starter build.
  // They will be connected only after their source code and dependencies are audited.
  res.json({
    app: "DRACK-ITACHI",
    status: "Dashboard online",
    engines: [
      { id: "drack-itachi", name: "DRACK-ITACHI BOT", status: "Not connected" },
      { id: "ochovoid", name: "OCHOVOID V4.0", status: "Pending source audit" }
    ],
    controlsEnabled: false,
    note: "Bot controls will be enabled after both engines are safely integrated."
  });
});

app.use(express.static(path.join(__dirname, "public"), {
  index: "index.html",
  extensions: ["html"]
}));

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("--------------------------------");
  console.log(" DRACK-ITACHI DASHBOARD");
  console.log("--------------------------------");
  console.log(`Status : ONLINE`);
  console.log(`Port   : ${PORT}`);
  console.log("--------------------------------");
});
