const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const usersFile = path.join(__dirname, "users.json");
const contactsFile = path.join(__dirname, "contacts.json");

function ensureFile(file) {
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify([]));
  }
}

function readFile(file) {
  ensureFile(file);
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}

function writeFile(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

/* =========================
   HTML PAGE ROUTES (NEW)
========================= */

app.get("/home", (req, res) => {
  res.send(`<h1>Welcome</h1><div class="card">AI + Blockchain Future</div>`);
});

app.get("/about", (req, res) => {
  res.send(`<h1>About</h1><div class="card">We build scalable systems.</div>`);
});

app.get("/tech", (req, res) => {
  res.send(`<h1>Tech</h1><div class="card">AI, Blockchain, Automation</div>`);
});

app.get("/services", (req, res) => {
  res.send(`
    <h1>Services</h1>
    <div class="card">AI Models</div>
    <div class="card">Smart Contracts</div>
  `);
});

app.get("/projects", (req, res) => {
  res.send(`<h1>Projects</h1><div class="card">AI Auditor Tool</div>`);
});

app.get("/contact", (req, res) => {
  res.send(`
    <h1>Contact</h1>
    <div class="card">
      <form hx-post="http://localhost:5000/contact"
            hx-target="#response"
            hx-swap="innerHTML">
        <input name="name" placeholder="Name" required />
        <input name="email" placeholder="Email" required />
        <textarea name="message" placeholder="Message" required></textarea>
        <button type="submit">Send</button>
      </form>
      <div id="response"></div>
    </div>
  `);
});

app.get("/signup", (req, res) => {
  res.send(`
    <h1>Signup</h1>
    <div class="card">
      <form hx-post="http://localhost:5000/signup"
            hx-target="#signupResponse"
            hx-swap="innerHTML">
        <input name="name" placeholder="Name" required />
        <input name="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />
        <button type="submit">Create</button>
      </form>
      <div id="signupResponse"></div>
    </div>
  `);
});


/* =========================
   SIGNUP LOGIC
========================= */
app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.send("All fields are required");
  }

  const users = readFile(usersFile);

  if (users.find(u => u.email === email)) {
    return res.send("User already exists");
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
  };

  users.push(newUser);
  writeFile(usersFile, users);

  console.log("User saved:", newUser);

  res.send("Account created successfully 🚀");
});

/* =========================
   CONTACT LOGIC
========================= */

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  console.log("Contact request:", req.body);

  if (!name || !email || !message) {
    return res.send(`<p style="color:red;">All fields are required</p>`);
  }

  const contacts = readFile(contactsFile);

  const newMessage = {
    id: Date.now(),
    name,
    email,
    message,
    time: new Date().toISOString(),
  };

  contacts.push(newMessage);
  writeFile(contactsFile, contacts);

  console.log("Contact saved:", newMessage);

  res.send(`<p style="color:lightgreen;">Message saved successfully 🚀</p>`);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});




//--------------------------------------------------------
//LOGIN CARD ROUTE 
//--------------------------------------------------------




app.get("/login", (req, res) => {
  res.send(`
    <h1>Login</h1>

    <div class="card">
      <form
        hx-post="http://localhost:5000/authenticate"
        hx-target="#loginResponse"
        hx-swap="innerHTML"
      >
        <input name="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>

      <div id="loginResponse"></div>
    </div>
  `);
});





//--------------------------------------------------------
//AUTH ROUTE HANDLER
//--------------------------------------------------------

app.post("/authenticate", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.send(`<p style="color:red;">All fields required</p>`);
  }

  const users = readFile(usersFile);

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.send(`<p style="color:red;">Invalid credentials ❌</p>`);
  }

  console.log("User logged in:", user);

  res.send(`
  	<p style="color:lightgreen;">Login successful 🚀</p>
  	<script>
    	document.getElementById("content").innerHTML = "<h1>Dashboard</h1><div class='card'>Welcome ${user.name}</div>";
  	</script>
	`);

});
