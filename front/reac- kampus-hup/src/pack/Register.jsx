
import { useState } from "react";

function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();

        const trimmedUsername = username.trim();
        if (!trimmedUsername) {
            alert("Username harus diisi!");
            return;
        }

        // Validasi password
        if (password !== confirmPassword) {
            alert("Password dan konfirmasi password tidak sama!");
            return;
        }

        if (password.length < 6) {
            alert("Password minimal harus 6 karakter!");
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await fetch(
                "http://localhost:3000/api/Mahasiswas/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: trimmedUsername,
                        password
                    })
                }
            );

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    result.error || result.message || "Registrasi gagal."
                );
            }

            alert(result.message || "Registrasi berhasil!");

            // Kosongkan input setelah berhasil
            setUsername("");
            setPassword("");
            setConfirmPassword("");

        } catch (error) {
            const message = error instanceof Error
                ? error.message
                : "Terjadi kesalahan saat registrasi.";

            console.error("Register gagal:", message);
            alert(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleRegister}>
            <h2>Register</h2>

            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />

            <input
                type="password"
                placeholder="Konfirmasi Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
            />

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Memproses..." : "Register"}
            </button>
        </form>
    );
}

export default Register;
