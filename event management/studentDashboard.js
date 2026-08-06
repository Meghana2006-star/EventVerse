async function markAttendance(scannedToken) {
    await fetch("http://Localhost:8080/api/attendance/mark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            token: scannedToken,
            username: localStorage.getItem("username")
        })
    });
}
