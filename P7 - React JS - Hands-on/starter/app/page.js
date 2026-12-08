"use client";

import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";

export default function Beranda() {
  const [data, setData] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState("");
  const [isi, setIsi] = useState({ kode: "", nama: "", sks: "" });
  const [salah, setSalah] = useState({});
  const [pesan, setPesan] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/matkul")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal memuat mata kuliah.");
        return res.json();
      })
      .then(setData)
      .catch(() => setGalat("Gagal memuat mata kuliah."))
      .finally(() => setMemuat(false));
  }, []);

  async function kirim(e) {
    e.preventDefault();
    setSalah({});
    setPesan("");
    try {
      const res = await fetch("http://localhost:8000/matkul", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...isi, sks: Number(isi.sks) || isi.sks }),
      });
      const hasil = await res.json();
      if (res.status === 422) {
        const error = {};
        hasil.detail.forEach(({ loc, msg }) => { error[loc[1]] = msg; });
        setSalah(error);
        return;
      }
      if (!res.ok) {
        setSalah({ umum: hasil.detail || "Gagal menyimpan." });
        return;
      }
      setData((lama) => [...lama, hasil]);
      setIsi({ kode: "", nama: "", sks: "" });
      setPesan("Mata kuliah tersimpan.");
    } catch {
      setSalah({ umum: "Gagal menghubungi API." });
    }
  }

  return (
    <main>
      <h1>KRS</h1>
      <p>Feldy | 124140083 | PAW RB</p>
      <h2>Mata kuliah</h2>
      {memuat && <p>Memuat mata kuliah...</p>}
      {galat && <p role="alert">{galat}</p>}
      {data.map((m) => <KartuMatkul key={m.kode} {...m} />)}
      <h2>Tambah mata kuliah</h2>
      <form onSubmit={kirim}>
        {Object.keys(isi).map((kolom) => (
          <div key={kolom}>
            <label htmlFor={kolom}>{kolom.toUpperCase()}</label>
            <input id={kolom} value={isi[kolom]}
              onChange={(e) => setIsi({ ...isi, [kolom]: e.target.value })} />
            {salah[kolom] && <p role="alert">{salah[kolom]}</p>}
          </div>
        ))}
        {salah.umum && <p role="alert">{salah.umum}</p>}
        {pesan && <p role="status">{pesan}</p>}
        <button type="submit">Tambah</button>
      </form>
    </main>
  );
}
