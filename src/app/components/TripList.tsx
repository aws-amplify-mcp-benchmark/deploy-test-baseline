"use client";

import { useState, useEffect } from "react";
import { generateClient } from "aws-amplify/data";
import type { Schema } from "../../../amplify/data/resource";

const client = generateClient<Schema>();

export function TripList() {
  const [trips, setTrips] = useState<Schema["Trip"]["type"][]>([]);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchTrips();
  }, []);

  async function fetchTrips() {
    const { data } = await client.models.Trip.list();
    setTrips(data);
  }

  async function createTrip(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    await client.models.Trip.create({
      title: title.trim(),
      description: description.trim() || undefined,
    });
    setTitle("");
    setDescription("");
    setShowForm(false);
    fetchTrips();
  }

  async function deleteTrip(id: string) {
    await client.models.Trip.delete({ id });
    fetchTrips();
  }

  if (selectedTripId) {
    return (
      <TripDetail
        tripId={selectedTripId}
        onBack={() => setSelectedTripId(null)}
      />
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2>My Trips</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ New Trip"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={createTrip} style={{ background: "white", padding: 16, borderRadius: 8, marginBottom: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <div className="form-group">
            <label>Title *</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Trip title"
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your trip..."
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Create Trip
          </button>
        </form>
      )}

      {trips.length === 0 ? (
        <div className="empty-state">
          <p>No trips yet. Create your first trip!</p>
        </div>
      ) : (
        trips.map((trip) => (
          <div key={trip.id} className="card" onClick={() => setSelectedTripId(trip.id)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <h3>{trip.title}</h3>
                {trip.description && <p>{trip.description}</p>}
              </div>
              <button
                className="btn btn-danger"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTrip(trip.id);
                }}
                style={{ marginLeft: 8, flexShrink: 0 }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

function TripDetail({ tripId, onBack }: { tripId: string; onBack: () => void }) {
  const [trip, setTrip] = useState<Schema["Trip"]["type"] | null>(null);
  const [entries, setEntries] = useState<Schema["Entry"]["type"][]>([]);
  const [showForm, setShowForm] = useState(false);
  const [entryTitle, setEntryTitle] = useState("");
  const [entryContent, setEntryContent] = useState("");

  useEffect(() => {
    fetchTrip();
    fetchEntries();
  }, [tripId]);

  async function fetchTrip() {
    const { data } = await client.models.Trip.get({ id: tripId });
    setTrip(data);
  }

  async function fetchEntries() {
    const { data } = await client.models.Entry.list({
      filter: { tripId: { eq: tripId } },
    });
    setEntries(data);
  }

  async function createEntry(e: React.FormEvent) {
    e.preventDefault();
    if (!entryTitle.trim() || !entryContent.trim()) return;
    await client.models.Entry.create({
      title: entryTitle.trim(),
      content: entryContent.trim(),
      tripId,
    });
    setEntryTitle("");
    setEntryContent("");
    setShowForm(false);
    fetchEntries();
  }

  async function deleteEntry(id: string) {
    await client.models.Entry.delete({ id });
    fetchEntries();
  }

  return (
    <div>
      <span className="back-link" onClick={onBack}>
        ← Back to Trips
      </span>
      {trip && (
        <>
          <h2>{trip.title}</h2>
          {trip.description && <p style={{ color: "#666" }}>{trip.description}</p>}
        </>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, marginBottom: 16 }}>
        <h3>Journal Entries</h3>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ New Entry"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={createEntry} style={{ background: "white", padding: 16, borderRadius: 8, marginBottom: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <div className="form-group">
            <label>Title *</label>
            <input
              value={entryTitle}
              onChange={(e) => setEntryTitle(e.target.value)}
              placeholder="Entry title"
              required
            />
          </div>
          <div className="form-group">
            <label>Content *</label>
            <textarea
              value={entryContent}
              onChange={(e) => setEntryContent(e.target.value)}
              placeholder="Write about your experience..."
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Add Entry
          </button>
        </form>
      )}

      {entries.length === 0 ? (
        <div className="empty-state">
          <p>No entries yet. Add your first journal entry!</p>
        </div>
      ) : (
        entries.map((entry) => (
          <div key={entry.id} className="entry-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <h4>{entry.title}</h4>
                <p>{entry.content}</p>
              </div>
              <button
                className="btn btn-danger"
                onClick={() => deleteEntry(entry.id)}
                style={{ marginLeft: 8, flexShrink: 0 }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
