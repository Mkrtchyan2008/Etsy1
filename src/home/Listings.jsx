import React, { useEffect, useState } from "react";
import { getJson, uploadFile, postJson, downloadToBrowser } from "../api";

export default function Listings() {
  const [listings, setListings] = useState([]);
  const [myOrders, setMyOrders] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priceCents, setPriceCents] = useState("");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadListings() {
    const res = await getJson("/api/listings");
    setListings(res.listings || []);
  }
  async function loadOrders() {
    try {
      const res = await getJson("/api/orders/my");
      setMyOrders(res.orders || []);
    } catch (e) {
      // ignore if not logged in
    }
  }
  async function loadAll() {
    setError("");
    try {
      await Promise.all([loadListings(), loadOrders()]);
    } catch (e) {
      setError(e.message || "Failed to load data");
    }
  }

  useEffect(() => { loadAll(); }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setError("");
    if (!title || !priceCents || !file) {
      setError("Title, price and PDF are required");
      return;
    }
    try {
      setBusy(true);
      const fd = new FormData();
      fd.append("title", title);
      fd.append("description", description);
      fd.append("priceCents", String(priceCents));
      fd.append("file", file);
      await uploadFile("/api/listings", fd);
      setTitle(""); setDescription(""); setPriceCents(""); setFile(null);
      await loadAll();
    } catch (e) {
      setError(e.message || "Create failed");
    } finally {
      setBusy(false);
    }
  }

  async function handleOrder(listingId, type) {
    try {
      setBusy(true);
      await postJson("/api/orders", { listingId, type });
      await loadOrders();
      alert("Order placed");
    } catch (e) {
      alert(e.message || "Order failed");
    } finally {
      setBusy(false);
    }
  }

  function getOrderForListing(listingId) {
    return myOrders.find(o => o.listingId === listingId);
  }

  async function handleDownload(orderId, originalName) {
    try {
      await downloadToBrowser(`/api/orders/${orderId}/download`, originalName || "file.pdf");
    } catch (e) {
      alert(e.message || "Download failed");
    }
  }

  return (
    <div className="page">
      <h2>Listings</h2>
      {error && <div className="alert">{error}</div>}

      <form onSubmit={handleCreate} className="form" style={{ marginBottom: 24 }}>
        <h3>Create new listing</h3>
        <label>Title
          <input value={title} onChange={e => setTitle(e.target.value)} />
        </label>
        <label>Description
          <textarea value={description} onChange={e => setDescription(e.target.value)} />
        </label>
        <label>Price (cents)
          <input type="number" value={priceCents} onChange={e => setPriceCents(e.target.value)} />
        </label>
        <label>PDF file
          <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files?.[0] || null)} />
        </label>
        <button className="btn" disabled={busy}>{busy ? "Working…" : "Create"}</button>
      </form>

      <div className="list">
        {listings.map(l => {
          const order = getOrderForListing(l.id);
          return (
            <div key={l.id} className="card" style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <strong>{l.title}</strong>
                <span>{(l.priceCents/100).toFixed(2)}$</span>
              </div>
              <div className="muted">{l.description}</div>
              <div className="muted">File: {l.originalFileName}</div>
              <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                {!order && (
                  <>
                    <button type="button" className="btn" onClick={() => handleOrder(l.id, "purchase")} disabled={busy}>Buy</button>
                    <button type="button" className="btn" onClick={() => handleOrder(l.id, "rent")} disabled={busy}>Rent</button>
                  </>
                )}
                {order && (
                  <button type="button" className="btn" onClick={() => handleDownload(order.id, l.originalFileName)} disabled={busy}>Download</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
} 