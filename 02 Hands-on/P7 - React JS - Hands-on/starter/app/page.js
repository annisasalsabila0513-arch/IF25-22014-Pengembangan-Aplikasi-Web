
"use client";

import { useState, useEffect } from "react";
import KartuMatkul from "../components/KartuMatkul";

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [diambil, setDiambil] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    kode: "",
    nama: "",
    sks: "",
  });
  const [errors, setErrors] = useState({});
  const [pesan, setPesan] = useState("");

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

  async function tambahMatkul(e) {
    e.preventDefault();
    setErrors({});
    setPesan("");

    try {
      const response = await fetch("http://localhost:8000/matkul", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          sks: Number(form.sks),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 422 && Array.isArray(data.detail)) {
          const errorFields = {};

          data.detail.forEach((item) => {
            const field = item.loc[item.loc.length - 1];
            errorFields[field] = item.msg;
          });

          setErrors(errorFields);
        } else {
          setPesan(
            typeof data.detail === "string"
              ? data.detail
              : "Gagal menambahkan mata kuliah."
          );
        }
        return;
      }

      setMatkul((sebelumnya) => [...sebelumnya, data]);
      setForm({ kode: "", nama: "", sks: "" });
      setPesan("Mata kuliah berhasil ditambahkan!");
    } catch {
      setPesan("Tidak dapat terhubung ke API.");
    }
  }

  return (
    <main>
      <h1>Mata kuliah</h1>

      <h2>Total SKS: {totalSKS} / {batasSKS}</h2>

      <h2>Tambah Mata Kuliah</h2>

      <form onSubmit={tambahMatkul}>
        <div>
          <label>Kode:</label>
          <input
            value={form.kode}
            onChange={(e) =>
              setForm({ ...form, kode: e.target.value })
            }
          />
          {errors.kode && <p>{errors.kode}</p>}
        </div>

        <div>
          <label>Nama:</label>
          <input
            value={form.nama}
            onChange={(e) =>
              setForm({ ...form, nama: e.target.value })
            }
          />
          {errors.nama && <p>{errors.nama}</p>}
        </div>

        <div>
          <label>SKS:</label>
          <input
            type="number"
            value={form.sks}
            onChange={(e) =>
              setForm({ ...form, sks: e.target.value })
            }
          />
          {errors.sks && <p>{errors.sks}</p>}
        </div>

        <button type="submit">Tambah</button>
      </form>

      {pesan && <p>{pesan}</p>}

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
