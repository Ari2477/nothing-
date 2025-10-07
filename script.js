import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";

  const firebaseConfig = {
  apiKey: "AIzaSyBjY_o-TFiLTTdGtFo59k5OqyrIdYe5M5s",
  authDomain: "for-nothing-lastforever.firebaseapp.com",
  projectId: "for-nothing-lastforever",
  storageBucket: "for-nothing-lastforever.firebasestorage.app",
  messagingSenderId: "737440293237",
  appId: "1:737440293237:web:e929109a7d78d18fa9733c",
  measurementId: "G-SWP2PHDQ1G"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const emailEl = document.getElementById("email");
const passwordEl = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const googleBtn = document.getElementById("googleLogin");
const logoutBtn = document.getElementById("logoutBtn");

const userNameEl = document.getElementById("userName");
const userEmailEl = document.getElementById("userEmail");
const userPhotoEl = document.getElementById("userPhoto");
const lastUpdatedEl = document.getElementById("lastUpdated");

if (loginBtn) {
  loginBtn.addEventListener("click", async () => {
    const email = emailEl.value.trim();
    const pwd = passwordEl.value;
    if (!email || !pwd) return alert("Email & password required");
    try {
      await signInWithEmailAndPassword(auth, email, pwd);
      
      window.location = "dashboard.html";
    } catch (err) {
      alert(err.message);
    }
  });
}

if (signupBtn) {
  signupBtn.addEventListener("click", async () => {
    const email = emailEl.value.trim();
    const pwd = passwordEl.value;
    if (!email || !pwd) return alert("Email & password required");
    try {
      await createUserWithEmailAndPassword(auth, email, pwd);
      alert("Account created — you can now sign in");
    } catch (err) {
      alert(err.message);
    }
  });
}

if (googleBtn) {
  googleBtn.addEventListener("click", async () => {
    try {
      await signInWithPopup(auth, provider);
      window.location = "dashboard.html";
    } catch (err) {
      alert(err.message);
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      window.location = "index.html";
    } catch (err) {
      alert(err.message);
    }
  });
}

onAuthStateChanged(auth, (user) => {
  const onDashboard = window.location.pathname.endsWith("dashboard.html");
  if (onDashboard) {
    if (!user) {
      window.location = "index.html";
      return;
    }
    if (userNameEl) userNameEl.textContent = user.displayName || "Anonymous";
    if (userEmailEl) userEmailEl.textContent = user.email || "";
    if (userPhotoEl) userPhotoEl.src = user.photoURL || "https://via.placeholder.com/80?text=U";
    if (lastUpdatedEl) lastUpdatedEl.textContent = new Date().toLocaleString();
  } else {
    const onIndex = window.location.pathname.endsWith("index.html") || window.location.pathname === "/" || window.location.pathname.endsWith("index.htm");
    if (onIndex && user) {
      window.location = "dashboard.html";
    }
  }
});

const canvas = document.getElementById("bgCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let W, H, particles;
  const init = () => {
    canvas.width = W = innerWidth;
    canvas.height = H = innerHeight;
    particles = [];
    for (let i = 0; i < Math.round((W * H) / 90000); i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.6 + Math.random() * 2.5,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        hue: 180 + Math.random() * 200
      });
    }
  };
  const step = () => {
    ctx.clearRect(0, 0, W, H);
    // subtle gradient
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "rgba(10,10,30,0.12)");
    g.addColorStop(1, "rgba(0,0,0,0.28)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      if (p.y > H + 10) p.y = -10;
      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue}, 85%, 60%, 0.08)`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < 120) {
          ctx.strokeStyle = `hsla(${(a.hue + b.hue)/2},80%,60%,${1 - d/120})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(step);
  };
  window.addEventListener("resize", init);
  init();
  step();
}

console.log("NeoFusion UI initialized. Replace firebaseConfig with your project values.");
