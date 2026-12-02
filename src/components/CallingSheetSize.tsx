import { useEffect, useState } from "react";
import { Text, TextInput, View } from "react-native";
import { api } from "../api";
import { ActionButton, Card, ErrorNotice } from "../ui";

export default function CallingSheetSize() {
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => { void api.get<{rowsPerSheet:number}>("/calling-lists/sheet-size").then(r => setValue(String(r.data.rowsPerSheet))).catch(e => setError(e instanceof Error ? e.message : "Unable to load sheet size")); }, []);
  async function save() {
    const rowsPerSheet = Number(value);
    if (!Number.isInteger(rowsPerSheet) || rowsPerSheet < 1 || rowsPerSheet > 1000) { setError("Enter a whole number from 1 to 1000."); return; }
    setBusy(true); setError(""); setNotice("");
    try { await api.patch("/calling-lists/sheet-size", { rowsPerSheet }); setNotice("Sheet size saved for new batches."); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to save sheet size"); }
    finally { setBusy(false); }
  }
  return <Card className="mb-4"><Text className="mb-2 text-lg font-bold">Calling sheet size</Text><Text className="mb-3">Maximum candidates per generated sheet. Changes apply when a new batch starts processing; existing batches keep their size.</Text><Text>Candidates per sheet (1–1000)</Text><View className="my-3"><TextInput accessibilityLabel="Candidates per sheet" keyboardType="number-pad" value={value} editable={!busy} onChangeText={setValue} style={{borderWidth:1,borderColor:"#94a3b8",borderRadius:8,padding:10}}/></View><ActionButton label="Save sheet size" disabled={busy || !value} onPress={() => void save()}/>{error ? <ErrorNotice message={error}/> : null}{notice ? <Text accessibilityRole="alert">{notice}</Text> : null}</Card>;
}
