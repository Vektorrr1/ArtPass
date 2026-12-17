// Polje forme sa natpisom. Zavisno od svojstava prikazuje običan unos,
// padajuću listu (izbori) ili veće polje za duži tekst (viseRedova).
function Polje({ natpis, vrednost, naPromenu, tip = 'text', izbori, viseRedova, primer }) {
  const promena = (e) => naPromenu(e.target.value);
  let unos;

  if (izbori) {
    unos = (
      <select value={vrednost} onChange={promena}>
        {izbori.map((izbor) => (
          <option key={izbor.vrednost} value={izbor.vrednost}>
            {izbor.tekst}
          </option>
        ))}
      </select>
    );
  } else if (viseRedova) {
    unos = <textarea rows="4" value={vrednost} placeholder={primer} onChange={promena} />;
  } else {
    unos = <input type={tip} value={vrednost} placeholder={primer} onChange={promena} />;
  }

  return (
    <label className="polje">
      <span className="polje__natpis">{natpis}</span>
      {unos}
    </label>
  );
}

export default Polje;
