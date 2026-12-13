
"use client";

import { useState } from "react";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [hasil, setHasil] = useState("");
  const [kategori, setKategori] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [pesan, setPesan] = useState("");
  const [controller, setController] = useState(null);

  async function ringkasPengumuman() {
    setMemuat(true);
    setPesan("");
    setHasil("");
    setKategori("");

    const abortController = new AbortController();
    setController(abortController);

    try {
      const response = await fetch("http://127.0.0.1:8000/ringkas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ teks }),
        signal: abortController.signal,
      });

      if (!response.ok) {
        if (response.status === 502) {
          throw new Error("Layanan AI gagal menghasilkan ringkasan (502). Silakan coba lagi.");
        }
        throw new Error(`Terjadi kesalahan: ${response.status}`);
      }

      const data = await response.json();

      setHasil(data.poin.join("\n"));
      setKategori(data.kategori);
    } catch (error) {
      if (error.name === "AbortError") {
        setPesan("Proses ringkasan dibatalkan.");
      } else {
        setPesan(error.message || "Terjadi kesalahan saat menghubungi server.");
      }
    } finally {
      setMemuat(false);
      setController(null);
    }
  }

  function batalkan() {
    if (controller) {
      controller.abort();
    }
  }

  return (
    <main style={{ maxWidth: "700px", margin: "30px auto", padding: "20px" }}>
      <h1>Ringkas Pengumuman</h1>

      <label htmlFor="teks">Masukkan teks pengumuman:</label>
      <textarea
        id="teks"
        value={teks}
        onChange={(e) => setTeks(e.target.value)}
        placeholder="Tempelkan teks pengumuman di sini..."
        rows={8}
        style={{ width: "100%", marginTop: "10px", padding: "10px" }}
      />

      <div style={{ marginTop: "15px" }}>
        <button
          onClick={ringkasPengumuman}
          disabled={memuat || teks.trim().length < 50 || teks.length > 4500}
        >
          {memuat ? "Sedang meringkas..." : "Ringkas"}
        </button>

        {memuat && (
          <button onClick={batalkan} style={{ marginLeft: "10px" }}>
            Batalkan
          </button>
        )}
      </div>

      {memuat && (
        <p role="status">
          Sedang memproses pengumuman. Perkiraan waktu: sekitar 10–30 detik.
        </p>
      )}

      {pesan && <p role="alert">{pesan}</p>}

      {hasil && (
        <section style={{ marginTop: "25px" }}>
          <h2>Hasil Ringkasan</h2>
          <p><strong>Dibuat AI</strong></p>
          <p>Kategori: {kategori}</p>

          <label htmlFor="hasil">Edit hasil ringkasan:</label>
          <textarea
            id="hasil"
            value={hasil}
            onChange={(e) => setHasil(e.target.value)}
            rows={5}
            style={{ width: "100%", marginTop: "10px", padding: "10px" }}
          />
        </section>
      )}
    </main>
  );
}
