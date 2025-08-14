// Login.jsx
const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const res = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();
        if (res.ok) {
            // Redirect to quiz start page
            navigate("/start-quiz");
        } else {
            alert(data.message);
        }
    } catch (err) {
        console.error(err);
    }
};
