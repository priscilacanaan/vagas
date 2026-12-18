"use client";

import { useState, type FormEvent } from "react";
import { AdminShell, PageTitle, card, field, ghost, primary } from "@/components/admin/AdminShell";
import {
  adPositions, adSenseStore, houseAdsStore, imageToDataUrl, isRunning, validLink, validPublisher, validSlot,
  type HouseAd, type Position,
} from "@/lib/ads";

export default function AdsPage() {
  return <AdminShell active="publicidade" requires="publicidade">{() => <Board />}</AdminShell>;
}

const positionLabel = (p: Position) => adPositions.find((x) => x.key === p)?.label ?? p;
const dateBR = (d?: string) => (d ? d.split("-").reverse().join("/") : "sem limite");

function Board() {
  const { value: ads, save } = houseAdsStore.useValue();
  const [editing, setEditing] = useState<HouseAd | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k) ?? "").trim();
    const file = data.get("image") as File;
    setError("");
    setMessage("");
    if (!text("advertiser") || !text("text")) return setError("Informe o anunciante e o texto do anúncio.");
    if (!validLink(text("link"))) return setError("O link precisa começar com http:// ou https://.");
    if (text("start") && text("end") && text("end") < text("start")) return setError("A data final é anterior à inicial.");
    try {
      const image = file?.size ? await imageToDataUrl(file) : data.get("removeImage") ? undefined : editing?.image;
      const ad: HouseAd = {
        // mantém o desenho da marca ao editar uma peça pronta; imagem enviada substitui o desenho
        id: editing?.id ?? `a${Date.now()}`,
        advertiser: text("advertiser"),
        text: text("text"),
        link: text("link"),
        position: text("position") as Position,
        start: text("start") || undefined,
        end: text("end") || undefined,
        active: editing?.active ?? true,
        clicks: editing?.clicks ?? 0,
        image,
      };
      const list = houseAdsStore.read();
      save(editing ? list.map((a) => (a.id === ad.id ? ad : a)) : [ad, ...list]);
      setMessage(editing ? "Anúncio atualizado." : "Anúncio instalado.");
      setEditing(null);
      setFormKey((k) => k + 1);
    } catch (err) {
      // falha ao ler a imagem ou falta de espaço no navegador
      setError(err instanceof Error && err.name !== "QuotaExceededError" ? err.message : "Sem espaço no navegador. Use uma imagem menor ou remova anúncios antigos.");
    }
  }

  return (
    <>
      <PageTitle title="Publicidade" text="Banners vendidos por nós aparecem primeiro. Onde não houver banner ativo, entra o Google AdSense, se configurado." />
      {message && <p role="status" className="mt-4 rounded-[var(--radius-control)] bg-brand-50 px-4 py-3 text-sm text-brand-700">{message}</p>}

      <form key={`${editing?.id ?? "novo"}-${formKey}`} onSubmit={submit} className={`${card} mt-6 grid gap-3 text-xs text-ink-700 sm:grid-cols-2`}>
        <h2 className="font-display text-xl text-ink-900 sm:col-span-2">{editing ? "Editar anúncio" : "Instalar anúncio próprio"}</h2>
        <label>Anunciante<input name="advertiser" defaultValue={editing?.advertiser} className={`${field} mt-1`} /></label>
        <label>Texto do anúncio<input name="text" maxLength={90} defaultValue={editing?.text} className={`${field} mt-1`} /></label>
        <label>Link de destino<input name="link" type="url" placeholder="https://" defaultValue={editing?.link} className={`${field} mt-1`} /></label>
        <label>Posição
          <select name="position" defaultValue={editing?.position ?? "home"} className={`${field} mt-1`}>
            {adPositions.map((p) => <option key={p.key} value={p.key}>{p.label} ({p.size})</option>)}
          </select>
        </label>
        <label>Início<input name="start" type="date" defaultValue={editing?.start} className={`${field} mt-1`} /></label>
        <label>Fim<input name="end" type="date" defaultValue={editing?.end} className={`${field} mt-1`} /></label>
        <label className="sm:col-span-2">Imagem (opcional: PNG, JPG ou WebP)<input name="image" type="file" accept="image/png,image/jpeg,image/webp" className="mt-1 block text-sm" /></label>
        {editing?.image && <label className="flex items-center gap-2 sm:col-span-2"><input type="checkbox" name="removeImage" /> Remover a imagem atual</label>}
        {error && <p role="alert" className="text-sm text-danger sm:col-span-2">{error}</p>}
        <div className="flex gap-2 sm:col-span-2">
          <button className={primary}>{editing ? "Salvar alterações" : "Instalar anúncio"}</button>
          {editing && <button type="button" onClick={() => setEditing(null)} className={ghost}>Cancelar</button>}
        </div>
      </form>

      <h2 className="font-display mt-8 text-2xl">Anúncios instalados</h2>
      {ads.length === 0 ? <p className="mt-3 text-sm text-ink-500">Nenhum anúncio próprio ainda.</p> : (
        <ul className="mt-3 space-y-2">
          {ads.map((a) => (
            <li key={a.id} className={`${card} flex flex-wrap items-center gap-3`}>
              {a.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.image} alt="" className="h-12 w-24 rounded object-cover" />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-medium">{a.advertiser} · {a.text}</p>
                <p className="text-xs text-ink-500">{positionLabel(a.position)} · de {dateBR(a.start)} até {dateBR(a.end)} · {a.clicks} clique(s)</p>
              </div>
              <span className="rounded-full bg-sand-100 px-2.5 py-1 text-xs">{isRunning(a) ? "no ar" : a.active ? "fora do período" : "pausado"}</span>
              <button type="button" onClick={() => save(ads.map((x) => (x.id === a.id ? { ...x, active: !x.active } : x)))} className={ghost}>{a.active ? "Pausar" : "Ativar"}</button>
              <button type="button" onClick={() => { setEditing(a); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={ghost}>Editar</button>
              <button type="button" onClick={() => window.confirm(`Excluir o anúncio de ${a.advertiser}?`) && save(ads.filter((x) => x.id !== a.id))} className={`${ghost} text-danger`}>Excluir</button>
            </li>
          ))}
        </ul>
      )}

      <AdSense />
    </>
  );
}

function AdSense() {
  const { value, ready, save } = adSenseStore.useValue();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const publisherId = String(data.get("publisherId") ?? "").trim();
    const slots = Object.fromEntries(adPositions.map((p) => [p.key, String(data.get(p.key) ?? "").trim()]));
    setMessage("");
    if (publisherId && !validPublisher(publisherId)) return setError("O código do editor tem o formato ca-pub- seguido de 16 números.");
    if (Object.values(slots).some((s) => s && !validSlot(s))) return setError("Cada bloco de anúncio é um número, copiado do painel do AdSense.");
    setError("");
    save({ publisherId, slots });
    setMessage("Configuração do AdSense gravada.");
  }

  return (
    <form key={ready ? JSON.stringify(value) : "carregando"} onSubmit={submit} className={`${card} mt-8 grid gap-3 text-xs text-ink-700 sm:grid-cols-2`}>
      <h2 className="font-display text-xl text-ink-900 sm:col-span-2">Google AdSense</h2>
      <p className="text-sm text-ink-500 sm:col-span-2">
        Os anúncios do Google só aparecem em um domínio próprio aprovado pelo AdSense, com o arquivo ads.txt publicado, e para quem aceitar os cookies. Em teste local eles não são exibidos.
      </p>
      <label className="sm:col-span-2">Código do editor<input name="publisherId" defaultValue={value.publisherId} placeholder="ca-pub-0000000000000000" className={`${field} mt-1`} /></label>
      {adPositions.map((p) => (
        <label key={p.key}>Bloco: {p.label}<input name={p.key} inputMode="numeric" defaultValue={value.slots[p.key] ?? ""} placeholder="número do bloco" className={`${field} mt-1`} /></label>
      ))}
      {error && <p role="alert" className="text-sm text-danger sm:col-span-2">{error}</p>}
      {message && <p role="status" className="text-sm text-brand-700 sm:col-span-2">{message}</p>}
      <button className={`${primary} sm:col-span-2`}>Gravar AdSense</button>
    </form>
  );
}
