"use client";

import { useEffect, useState } from "react";
import HistoryChart from "./components/historychart";

export default function Home() {
  const [indices, setIndices] = useState<any[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [history, setHistory] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    fetch("/api/indices")
      .then((res) => res.json())
      .then((json) => {
        setIndices(json.data || []);
      });
  }, []);

  const loadHistory = (id: string) => {
    setSelected(id);
    setLoading(true);

    fetch(`/api/indices/${id}/history`)
      .then((res) => res.json())
      .then((json) => {
        setHistory(json.data || {});
        setLoading(false);
      });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Crypto Indices</h1>

      {/* List of indices */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
        {indices.map((item: any) => (
          <button
            key={item.id}
            onClick={() => loadHistory(item.id)}
            className="p-4 border rounded-xl hover:bg-gray-900 transition text-left"
          >
            <p className="font-semibold text-lg">{item.name}</p>
            <p className="text-sm text-gray-400">{item.symbol}</p>
            {item.price && (
              <p className="text-xl mt-2 font-bold">Price: {item.price}</p>
            )}
          </button>
        ))}
      </div>

      {/* 30-Day detail */}
      {selected && (
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">
            30-Day Detail for: {selected}
          </h2>

          {loading && <p>Loading history...</p>}

          {history && (
            <div>
              {/* 📈 Chart */}
              <HistoryChart data={history.history} />

              {/* JSON Preview */}
              <pre className="bg-white text-black p-4 mt-6 rounded text-sm overflow-x-auto shadow">
                {JSON.stringify(history, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
