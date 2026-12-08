
"use client";

import { useState, useEffect } from "react";
import KartuMatkul from "../components/KartuMatkul";

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [diambil, setDiambil] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [error, setError] = useState("");

  const batasSKS = 27;
  const totalSKS = diambil.reduce((total, m) => total + m.sks, 0);

  useEffect(() => {
    fetch("http://localhost:8000/matkul")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Gagal mengambil data mata kuliah");
        }
        return response.json();
      })
      .then((data) => {
        setMatkul(data);
        setMemuat(false);
      })
      .catch(() => {
        setError("Gagal memuat data mata kuliah");
        setMemuat(false);
      });
  }, []);

  function ambilMatkul(m) {
    if (totalSKS + m.sks > batasSKS) {
      alert("Batas maksimal 27 SKS tercapai!");
      return;
    }

    setDiambil([...diambil, m]);
  }

  return (
    <main>
      <h1>Mata kuliah</h1>

      <h2>Total SKS: {totalSKS} / {batasSKS}</h2>

      {memuat && <p>Memuat data mata kuliah...</p>}

      {error && <p>{error}</p>}

      {!memuat && !error &&
        matkul.slice(0, 5).map((m) => (
          <KartuMatkul
            key={m.kode}
            kode={m.kode}
            nama={m.nama}
            sks={m.sks}
            onAmbil={() => ambilMatkul(m)}
            sudahDiambil={diambil.some(
              (item) => item.kode === m.kode
            )}
          />
        ))}
    </main>
  );
}
