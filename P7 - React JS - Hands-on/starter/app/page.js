"use client";

import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";

export default function Beranda() {
  const [data, setData] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState("");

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

  return (
    <main>
      <h1>KRS</h1>
      <p>Feldy | 124140083 | PAW RB</p>
      <h2>Mata kuliah</h2>
      {memuat && <p>Memuat mata kuliah...</p>}
      {galat && <p role="alert">{galat}</p>}
      {data.map((m) => <KartuMatkul key={m.kode} {...m} />)}
    </main>
  );
}
