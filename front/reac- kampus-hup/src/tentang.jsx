import { useState } from "react";

export default function Tentang() {

  //ambil daata dari loccal storage dulu
    const [user] = useState(() => {
      const savedUser = localStorage.getItem("user");
      if (!savedUser) return null;

      try {
        return JSON.parse(savedUser);
      } catch (error) {
        console.error("Data pengguna tersimpan tidak valid:", error);
        return null;
      }
    });

    return (
         <div id="footer">

          <div id="main">
            {user ? (
              <>
                <p>Nama: {user.name || user.username}</p>
                <p>Status: {user.status}</p>
              </>
            ) : (
              <p>Silakan login untuk melihat nama dan status.</p>
            )}
        </div>
        <div id="footer1">
          <h2>Tentang Web ini</h2>
        </div>
        <div id="footer2">
          <p>Pemrograman Web Arif rahmat darmawan 2026 nim:20252210169</p>
        </div>
      </div>
    );
}