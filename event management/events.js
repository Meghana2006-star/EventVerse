//window.backendLoaded = false;
const eventsData = {
    cultural: {
        events: [
            {
                name: "Dance Fest",
                desc: "Traditional and modern dance performances.",
                date: "2026-02-10",
                venue: "Main Auditorium",
                fee: "Free",
                organizer: "Cultural Club"
            },
            {
                name: "Drama Night",
                desc: "Stage plays and skits.",
                date: "2026-02-12",
                venue: "Open Air Theatre",
                fee: "₹100",
                organizer: "Drama Society"
            }
        ]
    },

    technical: {
        events: [
            {
                name: "Hackathon",
                desc: "24-hour coding challenge.",
                date: "2026-03-01",
                venue: "Innovation Lab",
                fee: "₹200",
                organizer: "Tech Club"
            },
            {
                name: "Tech Quiz",
                desc: "Test your technical knowledge.",
                date: "2026-03-03",
                venue: "Seminar Hall",
                fee: "Free",
                organizer: "CSI Chapter"
            }
        ]
    },

    "non-technical": {
        events: [
            {
                name: "Debate",
                desc: "Express your ideas confidently.",
                date: "2026-02-15",
                venue: "Conference Hall",
                fee: "Free",
                organizer: "Literary Club"
            },
            {
                name: "Quiz Bee",
                desc: "Fun general knowledge quiz.",
                date: "2026-02-16",
                venue: "Room A-204",
                fee: "₹50",
                organizer: "Quiz Club"
            }
        ]
    },

    sports: {
        events: [
            {
                name: "Football",
                desc: "Inter-college tournament.",
                date: "2026-01-25",
                venue: "Football Ground",
                fee: "Free",
                organizer: "Sports Committee"
            },
            {
                name: "Cricket",
                desc: "Knockout league matches.",
                date: "2026-01-28",
                venue: "Cricket Stadium",
                fee: "₹300",
                organizer: "Sports Committee"
            }
        ]
    },

    arts: {
        events: [
            {
                name: "Painting",
                desc: "Canvas art competition.",
                date: "2026-02-05",
                venue: "Art Room",
                fee: "₹100",
                organizer: "Fine Arts Club"
            },
            {
                name: "Craft Expo",
                desc: "Handmade artwork display.",
                date: "2026-02-06",
                venue: "Exhibition Hall",
                fee: "Free",
                organizer: "Creative Cell"
            }
        ]
    },

    music: {
        events: [
            {
                name: "Battle of Bands",
                desc: "Band vs band music battle.",
                date: "2026-02-20",
                venue: "Main Stage",
                fee: "₹150",
                organizer: "Music Club"
            },
            {
                name: "Solo Singing",
                desc: "Individual vocal performances.",
                date: "2026-02-21",
                venue: "Mini Auditorium",
                fee: "Free",
                organizer: "Music Club"
            }
        ]
    },

    workshops: {
        events: [
            {
                name: "Web Dev Workshop",
                desc: "Frontend & backend basics.",
                date: "2026-03-10",
                venue: "Computer Lab 1",
                fee: "₹500",
                organizer: "Developer Community"
            },
            {
                name: "AI Workshop",
                desc: "Intro to artificial intelligence.",
                date: "2026-03-12",
                venue: "AI Lab",
                fee: "₹700",
                organizer: "AI Club"
            }
        ]
    },

    others: {
        events: [
            {
                name: "Open Mic",
                desc: "Sing, speak or perform.",
                date: "2026-02-18",
                venue: "Cafeteria Stage",
                fee: "Free",
                organizer: "Student Council"
            },
            {
                name: "Fun Games",
                desc: "Relax and enjoy.",
                date: "2026-02-19",
                venue: "Activity Zone",
                fee: "Free",
                organizer: "Recreation Club"
            }
        ]
    }
};

/* READ CATEGORY FROM URL */
const params = new URLSearchParams(window.location.search);
const category = params.get("category");

/* DOM ELEMENTS */
const header = document.getElementById("categoryHeader");
const title = document.getElementById("categoryTitle");
const container = document.getElementById("eventsContainer");

// /* SAFETY CHECK */
// if (!category || !eventsData[category]) {
//     title.textContent = "Events";
// } else {
//     // ⚠️ THIS LINE IS WHY IMAGES WORK — DO NOT CHANGE
//     header.classList.add(category);

//     title.textContent =
//         category.replace("-", " ").toUpperCase() + " EVENTS";
  

//     eventsData[category].events.forEach(event => {
//         const card = document.createElement("div");
//         card.className = "event-card";

//     //     card.innerHTML = `
//     //         <h3>${event.name}</h3>
//     //         <p>${event.desc}</p>
//     //         <p><strong>📅 Date:</strong> ${event.date}</p>
//     //         <p><strong>📍 Venue:</strong> ${event.venue}</p>
//     //         <p><strong>👤 Organizer:</strong> ${event.organizer}</p>
//     //         <p><strong>₹ Fee:</strong> ${event.fee}</p>
            
//     //          <button class="register-btn"
//     //     onclick="openEventDetails('${category}', '${event.name}')">
//     //     Register
//     // </button>
//     //     `;
//     const isAdmin = localStorage.getItem("isAdmin") === "true";

// card.innerHTML = `
//     <h3>${event.name}</h3>
//     <p>${event.desc}</p>
//     <p><strong>📅 Date:</strong> ${event.date}</p>
//     <p><strong>📍 Venue:</strong> ${event.venue}</p>
//     <p><strong>👤 Organizer:</strong> ${event.organizer}</p>
//     <p><strong>₹ Fee:</strong> ${event.fee}</p>
    
    
//     ${
//         isAdmin && event.organizer === "Admin"
//         ? `<button onclick="deleteAdminEvent('${category}', '${event.name}')">Delete</button>`
//         : ""
//     }

//     <button class="register-btn"
//         onclick="registerEvent('${category}', '${event.name}')">
//         Register
//     </button>
// `;
// const loggedUser = localStorage.getItem("username");
// const loggedRole = localStorage.getItem("role");
// fetch("http://localhost:8080/api/events/all")
//     .then(res => res.json())
//     .then(data => {
//        const uniqueEvents = [];
//         const seen = new Set();

//         data.forEach(event => {
//             const key = event.eventName + "|" + event.createdBy; 
//             if (!seen.has(key)) {
//                 seen.add(key);
//                 uniqueEvents.push(event);
//             }
//         }); 
//             uniqueEvents
//             .filter(ev => ev.location.toLowerCase() === category.toLowerCase())

//             .forEach(event => {
//                 const card = document.createElement("div");
//                 card.className = "event-card";

//                 card.innerHTML = `
//     <h3>${event.eventName}</h3>
//     <p>Posted by admin</p>
//     <p><strong>📅 Date:</strong> TBA</p>
//     <p><strong>📍 Venue:</strong> To be announced</p>
//     <p><strong>👤 Organizer:</strong> ${event.createdBy}</p>
//     <p><strong>₹ Fee:</strong> Free</p>

//     <button class="register-btn"
//         onclick="registerEvent('${category}', '${event.eventName}')">
//         Register
//     </button>


//     ${
//         loggedRole === "admin"
//         ? `<button onclick="generateQR('${category}', '${event.eventName}')">
//               Generate QR
//            </button>
//            <canvas id="qrCanvas"></canvas>`
//         : ""
//     }
// `;
// const loggedUser = localStorage.getItem("username");

// // Show Delete button if logged in user is the organizer
// if (loggedUser === event.createdBy) {
//     const deleteBtn = document.createElement("button");
//     deleteBtn.textContent = "Delete Event";
//     deleteBtn.style.marginLeft = "10px";
//     deleteBtn.onclick = () => deleteEvent(event.id, card);
//     card.appendChild(deleteBtn);
// }


//                 container.appendChild(card);
//             });
//     });

/* SAFETY CHECK */
if (!category || !eventsData[category]) {
    title.textContent = "Events";
} else {
    header.classList.add(category);

    title.textContent =
        category.replace("-", " ").toUpperCase() + " EVENTS";

    // HARD-CODED EVENTS LOAD
    eventsData[category].events.forEach(event => {
        const card = document.createElement("div");
        card.className = "event-card";

        const isAdmin = localStorage.getItem("isAdmin") === "true";

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>${event.desc}</p>
            <p><strong>📅 Date:</strong> ${event.date}</p>
            <p><strong>📍 Venue:</strong> ${event.venue}</p>
            <p><strong>👤 Organizer:</strong> ${event.organizer}</p>
            <p><strong>₹ Fee:</strong> ${event.fee}</p>

            ${
                isAdmin && event.organizer === "Admin"
                ? `<button onclick="deleteAdminEvent('${category}', '${event.name}')">Delete</button>`
                : ""
            }

            <button class="register-btn"
                onclick="registerEvent('${category}', '${event.name}')">
                Register
            </button>
        `;

        container.appendChild(card);
    });
}   // ✅ THIS IS THE BRACE YOU WERE MISSING
fetch("http://Localhost:8080/api/events/all")
    .then(res => res.json())
    .then(data => {
        const uniqueEvents = [];
        const seen = new Set();

        data.forEach(event => {
            const key = event.eventName + "|" + event.createdBy;
            if (!seen.has(key)) {
                seen.add(key);
                uniqueEvents.push(event);
            }
        });

        const loggedUser = localStorage.getItem("username");
        const loggedRole = localStorage.getItem("role");

        uniqueEvents
            .filter(ev => ev.location.toLowerCase() === category.toLowerCase())
            .forEach(event => {
                const card = document.createElement("div");
                card.className = "event-card";

                card.innerHTML = `
                    <h3>${event.eventName}</h3>
                    <p>Posted by admin</p>
                    <p><strong>📅 Date:</strong> TBA</p>
                    <p><strong>📍 Venue:</strong> To be announced</p>
                    <p><strong>👤 Organizer:</strong> ${event.createdBy}</p>
                    <p><strong>₹ Fee:</strong> Free</p>

                    <button class="register-btn"
                        onclick="registerEvent('${category}', '${event.eventName}')">
                        Register
                    </button>

                    ${
                        loggedRole === "admin"
                        ? `<button onclick="generateQR('${category}', '${event.eventName}')">
                              Generate QR
                           </button>
                           <canvas id="qrCanvas"></canvas>`
                        : ""
                    }
                `;

                if (loggedUser === event.createdBy) {
                    const deleteBtn = document.createElement("button");
                    deleteBtn.textContent = "Delete Event";
                    deleteBtn.style.marginLeft = "10px";
                    deleteBtn.onclick = () => deleteEvent(event.id, card);
                    card.appendChild(deleteBtn);
                }

                container.appendChild(card);
            });
    });

// if (loggedRole === "admin" && event.organizer === "Admin") {
//     card.innerHTML += `
//         <button onclick="generateQR('${category}', '${event.name}')">
//             Generate QR
//         </button>
//         <canvas id="qrCanvas"></canvas>
//     `;
// }

// //chnages are above this line 

//         container.appendChild(card);
//     });

// }
//changes are below it 
function openEventDetails(category, eventName) {
    window.location.href =
        `event-details.html?category=${category}&event=${encodeURIComponent(eventName)}`;
}

//changs made by bhuvana (based on backend)
let qrInterval;

function generateQR(category, eventName) {
    clearInterval(qrInterval);

    function createQR() {
        const token = `${category}|${eventName}|${Date.now()}`;

        fetch("http://Localhost:8080/api/attendance/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token })
        });

        const canvas = document.getElementById("qrCanvas");
        QRCode.toCanvas(canvas, token);
    }

    createQR();                    // first QR immediately
    qrInterval = setInterval(createQR, 30000); // refresh every 30 sec
}
function registerEvent(category, eventName) {
    const username = localStorage.getItem("username");

    if (!username) {
        alert("Please login first");
        return;
    }

    fetch("http://Localhost:8080/api/registrations/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: username,
            category: category,
            eventName: eventName
        })
    })
    .then(res => {
        if (!res.ok) throw new Error();
        alert("Successfully registered for the event!");
    })
    .catch(() => {
        alert("Registration failed");
    });
}
//changes done yest 
function deleteEvent(eventId, cardElement) {
    if (!confirm("Are you sure you want to delete this event?")) return;

    fetch(`http://Localhost:8080/api/events/delete/${eventId}`, {
        method: "DELETE"
    })
    .then(res => {
        if (!res.ok) throw new Error();
        alert("Event deleted successfully!");
        cardElement.remove(); // remove the card from the page
    })
    .catch(() => {
        alert("Failed to delete event");
    });
}
// last changes
document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");

    if (category) {
        loadCategoryEvents(category);
    }
});