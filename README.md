# Socket Backend Projekt

Ez a projekt egy Node.js alapú backend, amely Socket.io-t használ a Flutter frontend által történő kapcsolódáshoz. Az API végpont segítségével különböző parancsokat küldhetünk a backendnek.

## Telepítés

1. Klónozd a repót, vagy másold át a fájlokat.
2. Nyisd meg a terminált és navigálj a projekt mappájába.
3. Futtasd a következő parancsot a szükséges csomagok telepítéséhez:
   
   ```bash
   npm install
   ```

## Használat

A projekt elindításához futtasd a következő parancsot:

```bash
node server.js
```

A szerver alapértelmezés szerint a `3000`-es porton fut.

### API Végpontok

#### POST /api/docommand

Ez a végpont fogadja a parancsokat. A kérésnek a következő formátumban kell lennie:

```json
{
  "command": "call",
  "data": [
    {"phone": "+3620219...."}
  ]
}
```

- `command`: A parancs típusa (pl. "call")
- `data`: Lista, amely tartalmazza az adatokat (pl. telefonszám)

A kérés sikeres végrehajtása esetén a válasz a következő formátumban érkezik:

```json
{
  "command": "call",
  "data": {
    "phone": "+3620219...."
  }
}
```

## Socket Kommunikáció

Létrejön egy Socket.io kapcsolat, amelyen keresztül a parancsokat a csatlakozó kliensekhez küldjük. A klienseknek figyelniük kell annak érdekében, hogy megkapják a parancsokat.

## Fejlesztő

- Antal Viktor

## License

MIT License