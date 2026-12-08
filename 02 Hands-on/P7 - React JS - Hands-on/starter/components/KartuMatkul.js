
import styles from "./kartu.module.css";

export default function KartuMatkul({
  kode,
  nama,
  sks,
  onAmbil,
  sudahDiambil,
}) {
  return (
    <article className={styles.kartu}>
      <h3>{nama}</h3>
      <p>Kode: {kode}</p>
      <p>SKS: {sks}</p>

      <button onClick={onAmbil} disabled={sudahDiambil}>
        {sudahDiambil ? "Sudah diambil" : "Ambil mata kuliah"}
      </button>
    </article>
  );
}
