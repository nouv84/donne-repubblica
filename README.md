# Le Donne della Repubblica

Archivio aperto sulle donne nella politica italiana, dalla Resistenza a oggi.

Contiene circa 1400 schede: donne decorate della Resistenza, le 21 elette all'Assemblea Costituente, sindache, parlamentari, ministre e presidenti di Regione. Ogni scheda ha almeno due fonti. La copertura non è completa: che cosa c'è e che cosa manca è scritto nella pagina «Metodo e fonti».

Il sito è su https://www.donnerepubblica.it

## Come funziona

- `dati/donne.json`: le schede
- `dati/fonti.json`: le fonti condivise
- `dati/eventi.json`: la linea del tempo
- `dati/temi.json`: i temi, con le donne di ogni tema e il motivo per cui ci sono (se vuoto, vale la sintesi della scheda)
- `dati/leggi.json`: le leggi nate anche da una proposta con la prima firma di una donna, con il collegamento al testo e alla proposta
- `dati/regioni.json`: la presentazione delle pagine regionali; i nomi fra parentesi graffe diventano collegamenti alle schede
- `dati/percorsi.json`: i percorsi di lettura della pagina iniziale, con le donne in ordine e poche righe per ognuna
- `dati/dediche.json`: vie, scuole, sale, premi e francobolli dedicati alle donne delle schede, un luogo per riga con la sua fonte (senza Comune se vale per tutta l’Italia; `*costituenti` se riguarda tutte e ventuno)
- `dati/comuni.json`: dove sta ogni Comune sulla mappa dei luoghi, in punti della mappa di `src/mappa.json` (da GeoNames, CC BY 4.0, proiezione UTM 32); serve una riga per ogni Comune nuovo in `dediche.json`
- `dati/foto.json`: autore, licenza e origine di ogni foto (i file sono in `src/foto/`)
- `src/mappa.json`: i confini delle regioni (Istat, CC BY, versione openpolis semplificata)
- `sito.json`: nome, indirizzo e contatti
- `strumenti/controlla-date-di-morte.py`: ogni settimana confronta le schede senza data di morte con gli elenchi di Senato, Parlamento europeo e Wikidata (quest’ultimo solo come segnalazione: la data entra dopo due fonti lette)
- `strumenti/controlli/`: `prove.sh` prova pagine, moduli, SEO e date (servono Playwright e Python); `settimanale.py` controlla privacy, leggibilità, frasi ripetute e collegamenti alle fonti
- `costruisci.mjs`: genera il sito in `pubblico/`
- `strumenti/anteprime.py`: disegna le immagini che compaiono quando si condivide una scheda (servono `pillow`, `fonttools` e `brotli`)

Serve solo Node.js 20 o successivo:

    node costruisci.mjs

La costruzione si ferma se una scheda ha meno di due fonti. Il titolare dei dati si passa con la variabile `TITOLARE_DATI`: finché manca, le pagine chiedono ai motori di ricerca di non indicizzarle. La messa in rete parte a mano, da `.github/workflows/sito.yml`.

## Contribuire

Le regole sono in [CONTRIBUTING.md](CONTRIBUTING.md).

## Licenze

Chi riusa testi e dati indichi come autore «Le Donne della Repubblica».

Codice: MIT ([LICENSE](LICENSE)). Testi e dati: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it). Le foto non rientrano in questa licenza: ognuna ha la sua, indicata in `dati/foto.json`. Il carattere Sofia Sans ha licenza SIL OFL (`src/font/LICENSE`).
