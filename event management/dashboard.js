const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");

    toggleBtn.textContent =
        document.body.classList.contains("light") ? "🌞" : "🌙";
});
function goToCategory(category) {
    window.location.href = `events.html?category=${category}`;
}
// changes made by bhuvana
function toggleProfileMenu() {
    const menu = document.getElementById("profileMenu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}

function selectRole(role) {
    document.getElementById("profileMenu").style.display = "none";

    if (role === "admin") {
        document.getElementById("adminPanel").style.display = "block";
        //changes made are below
        localStorage.setItem("isAdmin", "true");

    } else {
        document.getElementById("adminPanel").style.display = "none";
        //changes made are below
        localStorage.removeItem("isAdmin");
        openScanner();

    }
}

function postEvent() {
    const theme = document.getElementById("eventTheme").value;
    const name = document.getElementById("eventName").value;
    const desc = document.getElementById("eventDesc").value;
    if (!theme || !name || !desc) {
        alert("Fill all fields");
        return;
    }

    fetch("http://localhost:8080/api/events/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        eventName: name,
        location: theme,
        startTime: null,
        endTime: null,
        createdBy: localStorage.getItem("username")
        })
    })
    .then(res => {
    if (!res.ok) throw new Error();
    alert("Event posted successfully!");
    setTimeout(() => {
        window.location.href = `events.html?category=${theme}`;
    }, 500);
})
    .catch(() => {
        alert("Failed to post event");
    });

    document.getElementById("eventName").value = "";
    document.getElementById("eventDesc").value = "";
    // if (!theme || !name || !desc) {
    //     alert("Fill all fields");
    //     return;
    // }

    // let events = JSON.parse(localStorage.getItem(theme + "_events")) || [];
    // events.push({ name, desc });
    // localStorage.setItem(theme + "_events", JSON.stringify(events));

    // alert("Event posted successfully!");

    // document.getElementById("eventName").value = "";
    // document.getElementById("eventDesc").value = "";
}
// changes made by bhuvana(based on backend)
async function generateQR(eventId) {
    const res = await fetch(`http://localhost:8080/api/qr/generate/${eventId}`, {
        method: "POST"
    });

    const data = await res.json();

    QRCode.toCanvas(document.getElementById("qrCanvas"), data.qrToken);
}
//changes made based on backend 
async function registerEvent(eventName) {
    const username = localStorage.getItem("username");

    if (!username) {
        alert("Please login first");
        return;
    }

    const res = await fetch("http://localhost:8080/api/attendance/mark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: username,
            token: eventName
        })
    });

    if (res.ok) {
        alert("Successfully registered for the event");
    } else {
        alert("Already registered or error");
    }
}

// ---------- LOGOUT FUNCTION ----------
function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}
// ---------------- STUDENT QR SCANNER ----------------

let qrScanner;

function openScanner() {
    document.getElementById("scannerPanel").style.display = "flex";

    qrScanner = new Html5Qrcode("reader");

    qrScanner.start(
        { facingMode: "environment" },
        {
            fps: 10,
            qrbox: 250
        },
        qrCodeMessage => {
            handleScannedToken(qrCodeMessage);
        }
    );
}

function closeScanner() {
    if (qrScanner) {
        qrScanner.stop();
    }
    document.getElementById("scannerPanel").style.display = "none";
}

function handleScannedToken(token) {
    const username = localStorage.getItem("username");

    if (!username) {
        alert("Please login first");
        return;
    }

    fetch("http://localhost:8080/api/attendance/mark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            UserName: username,
            token: token
        })
    })
    .then(res => {
        if (!res.ok) throw new Error();
        alert("Attendance marked successfully!");
        closeScanner();
    })
    .catch(() => {
        alert("Attendance already marked or error");
    });
}

