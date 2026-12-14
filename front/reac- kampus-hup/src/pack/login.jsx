
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:3000/api/Mahasiswas/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: username.trim(),
                        password
                    })
                }
            );

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(result.error || result.message || "Login gagal.");
            }

            if (!result.token) {
                throw new Error("Respons login tidak berisi token.");
            }
            if (!result.user || typeof result.user !== "object") {
                throw new Error("Respons login tidak berisi data pengguna.");
            }

            localStorage.setItem("token", result.token);
            localStorage.setItem("user", JSON.stringify(result.user));
            alert(result.message || "Login berhasil!");

        } catch (error) {
            const message = error instanceof Error ? error.message : "Terjadi kesalahan saat login.";
            console.error("Login gagal:", message);
            alert(message);
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">
                Login
            </button><br></br>
            <button type="button" onClick={() => navigate("/register")}>
                Registrasi
            </button>
        </form>
    
    );
}

export default Login;
