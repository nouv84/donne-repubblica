# Le Donne della Repubblica

Archivio aperto sulle donne nella politica italiana, dalla Resistenza a oggi.

Contiene le 19 Medaglie d'oro e 34 Medaglie d'argento al valor militare della Resistenza, le 21 donne elette all'Assemblea Costituente, 13 sindache del 1946 e le parlamentari delle prime otto legislature (1948-1983), più le prime 67 delle 90 entrate fra il 1983 e il 1992, con le prime consigliere regionali della Valle d'Aosta e la prima sindaca lucana. Del periodo dal 1992 a oggi ci sono 52 donne fra ministre e presidenti, 14 presidenti di Regione dal 1981 12 sindache di capoluoghi di regione dal 1983 e le prime sindache di altri capoluoghi di provincia. Sono previste le altre sindache, le partigiane e le staffette, poi le parlamentari successive e le amministratrici locali.

## Come funziona

- `dati/donne.json`: le schede
- `dati/fonti.json`: le fonti condivise
- `dati/eventi.json`: la linea del tempo
- `dati/temi.json`: i temi, con le donne di ogni tema e il motivo per cui ci sono (se vuoto, vale la sintesi della scheda)
- `dati/foto.json`: autore, licenza e origine di ogni foto (i file sono in `src/foto/`)
- `src/mappa.json`: i confini delle regioni (Istat, CC BY, versione openpolis semplificata)
- `sito.json`: nome, indirizzo e contatti
- `costruisci.mjs`: genera il sito in `pubblico/`

Serve solo Node.js 20 o successivo:

    node costruisci.mjs

La costruzione si ferma se una scheda ha meno di due fonti. Finché `indirizzo` in `sito.json` è vuoto, le pagine chiedono ai motori di ricerca di non indicizzarle.

## Contribuire

Le regole sono in [CONTRIBUTING.md](CONTRIBUTING.md).

## Licenze

Chi riusa testi e dati indichi come autore «Le Donne della Repubblica».

Codice: MIT ([LICENSE](LICENSE)). Testi e dati: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it). Le foto non rientrano in questa licenza: ognuna ha la sua, indicata in `dati/foto.json`. Il carattere Sofia Sans ha licenza SIL OFL (`src/font/LICENSE`).
