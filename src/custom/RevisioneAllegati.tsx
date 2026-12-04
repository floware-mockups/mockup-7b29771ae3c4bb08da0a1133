// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("RevisioneAllegati");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("RevisioneAllegati");
import { useState } from "react";
import { Button, Card, Select, TextArea, Badge, useTable } from "../floware";

export default function RevisioneAllegati({ pageId }) {__mk();
  const table = useTable(pageId);
  const [riferimento, setRiferimento] = useState("");
  const [tipo, setTipo] = useState("Determina");
  const [originale, setOriginale] = useState("");
  const [aggiornato, setAggiornato] = useState("");
  const [criteri, setCriteri] = useState("Oggetto\nImporto\nDurata");
  const [mostra, setMostra] = useState(false);
  if (!table) return null;
  const iRif = table.column("Riferimento");
  if (iRif < 0) return <p>Manca la colonna Riferimento.</p>;
  const riferimenti = table.rows.map((r) => (__mk(), r[iRif]));
  const selezione = riferimenti.includes(riferimento) ? riferimento : (riferimenti[0] || "");
  const elenco = criteri.split("\n").map((c) => (__mk(), c.trim())).filter((c) => (__mk(), c !== ""));
  const testoEsaminato = aggiornato.trim() ? aggiornato : originale;
  const risultati = elenco.map((criterio) => ((__mk(), { criterio, presente: testoEsaminato.toLocaleLowerCase("it-IT").includes(criterio.toLocaleLowerCase("it-IT")) })));
  const mancanti = risultati.filter((r) => (__mk(), !r.presente)).length;
  const prima = originale.split("\n");
  const dopo = aggiornato.split("\n");
  const indici = (prima.length >= dopo.length ? prima : dopo).map((r, i) => (__mk(), i));
  const variazioni = indici.filter((i) => (__mk(), (prima[i] ?? "") !== (dopo[i] ?? ""))).length;
  const cambiaRiferimento = (valore) => {__mk();
    setRiferimento(valore);
    setOriginale("");
    setAggiornato("");
    setMostra(false);
  };
  const modificaOriginale = (valore) => {__mk(); setOriginale(valore); setMostra(false); };
  const modificaAggiornato = (valore) => {__mk(); setAggiornato(valore); setMostra(false); };
  return (
    <Card title="Allegati: revisione assistita e confronto">
      <div className="grid gap-4 text-(--mk-text)">
        <p className="text-sm text-(--mk-muted)">Usa gli strumenti della pagina per caricare o ricaricare un PDF o P7M e leggerne il contenuto. Questo riquadro non legge automaticamente gli allegati: riporta qui soltanto testi di prova, senza dati personali. I testi restano in memoria e non vengono scritti nei file.</p>
        <div className="grid gap-3 md:grid-cols-2">
          <Select label="Comunicazione di riferimento" value={selezione} options={riferimenti} onChange={cambiaRiferimento} />
          <Select label="Tipo di atto dichiarato" value={tipo} options={["Determina", "Delibera", "Contratto"]} onChange={(v) => {__mk(); setTipo(v); setMostra(false); }} />
        </div>
        <p className="text-sm text-(--mk-muted)">Il tipo non viene riconosciuto automaticamente. Cambiare comunicazione svuota i testi; i criteri restano disponibili.</p>
        <div className="grid gap-3 md:grid-cols-2">
          <TextArea label="Testo originale" value={originale} onChange={modificaOriginale} rows={7} />
          <TextArea label="Testo della versione aggiornata" value={aggiornato} onChange={modificaAggiornato} rows={7} />
        </div>
        <TextArea label="Criteri configurabili: una parola o frase da cercare per riga" value={criteri} onChange={(v) => {__mk(); setCriteri(v); setMostra(false); }} rows={4} />
        <p className="text-sm text-(--mk-muted)">Sono semplici ricerche letterali senza distinzione tra maiuscole e minuscole, non regole normative. Il controllo usa la versione aggiornata, se presente, altrimenti l’originale.</p>
        <Button disabled={!selezione || !testoEsaminato.trim()} onClick={() => (__mk(), setMostra(true))}>Controlla testi e confronta</Button>
        {mostra && <div className="grid gap-4">
          <h3 className="font-semibold">Esito testuale — {selezione} · {tipo}</h3>
          <Badge tone="neutral">Revisione umana necessaria</Badge>
          <p>{!elenco.length ? "Nessun criterio configurato: controllo non eseguito." : mancanti ? String(mancanti) + " criteri non trovati nel testo esaminato." : "Tutte le espressioni configurate sono presenti. Questo non dimostra completezza o correttezza dell’atto."}</p>
          <ul className="list-disc pl-5">
            {risultati.map((r, i) => (__mk(), <li key={i}><strong>{r.criterio}</strong>: {r.presente ? "espressione presente; verificarne contesto e correttezza" : "espressione non trovata; controllare omissioni o formulazioni diverse"}.</li>))}
          </ul>
          <p className="text-sm">Controllo umano: verificare documento completo e allegati, competenze, riferimenti e fonti vigenti, coerenza di importi e date, firme e applicabilità dei criteri al caso. Nessuna verifica normativa è stata eseguita.</p>
          <h3 className="font-semibold">Confronto delle versioni</h3>
          {!originale.trim() || !aggiornato.trim() ? <p>Per confrontare servono entrambi i testi.</p> : <>
            <p className="text-sm">{variazioni} righe differenti. Confronto per posizione: inserimenti e spostamenti possono evidenziare anche righe successive. Il giallo indica l’intera riga diversa, non singole parole. Impaginazione, immagini e firme non sono confrontate.</p>
            <div className="grid gap-3 md:grid-cols-2">
              {["Originale", "Versione aggiornata"].map((titolo, lato) => (__mk(), <div key={titolo} className="min-w-0 rounded border border-(--mk-border) p-3">
                <h4 className="mb-2 font-semibold">{titolo}</h4>
                {indici.map((i) => {__mk();
                  const diverso = (prima[i] ?? "") !== (dopo[i] ?? "");
                  const righe = lato === 0 ? prima : dopo;
                  return <div key={i} className="mb-1 whitespace-pre-wrap break-words rounded p-1 text-sm" style={{ backgroundColor: diverso ? "var(--mk-c-yellow-soft)" : "var(--mk-surface)", color: "var(--mk-text)" }}><span className="text-(--mk-muted)">{i + 1}. </span>{righe[i] ?? "[Riga assente]"}{diverso && <span> — modificata</span>}</div>;
                })}
              </div>))}
            </div>
          </>}
        </div>}
      </div>
    </Card>
  );
}
