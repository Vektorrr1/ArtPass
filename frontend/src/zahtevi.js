const SERVER = 'http://localhost:3001/api';

// Šalje zahtev serveru i vraća podatke iz odgovora.
// Kada server javi grešku, baca se greška sa njegovom porukom, pa stranica može da je prikaže.
export async function pozovi(metoda, putanja, podaci) {
  const podesavanja = { method: metoda, headers: {} };

  // token prijavljenog korisnika ide uz svaki zahtev
  const token = localStorage.getItem('token');
  if (token) {
    podesavanja.headers.Authorization = 'Bearer ' + token;
  }

  if (podaci) {
    podesavanja.headers['Content-Type'] = 'application/json';
    podesavanja.body = JSON.stringify(podaci);
  }

  let odgovor;
  try {
    odgovor = await fetch(SERVER + putanja, podesavanja);
  } catch (err) {
    throw new Error('Server nije dostupan. Proverite da li je backend pokrenut.');
  }

  const rezultat = await odgovor.json();

  if (!odgovor.ok) {
    throw new Error(rezultat.poruka);
  }

  return rezultat;
}
