"use client";

import { useEffect, useState } from "react";
import { TriggerQueue } from "@/src/components/trigger-queue";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [sap, setSap] = useState([]);
  const [importData, setImportData] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch("/api/messages")
        .then((res) => res.json())
        .then((data) => setMessages(data));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch("/api/sap")
        .then((res) => res.json())
        .then((data) => setSap(data));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch("/api/import")
        .then((res) => res.json())
        .then((data) => setImportData(data));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="">
      <TriggerQueue />

      <div className="grid grid-cols-2 gap-4 p-3">
        <div >
          <h1 className="text-2xl font-bold">Messages</h1>
          <pre className="text-xs">{JSON.stringify(messages, null, 2)}</pre>
        </div>

        <div>
          <h1 className="text-2xl font-bold">Sap</h1>
          <pre className="text-xs">{JSON.stringify(sap, null, 2)}</pre>
        </div>

        <div>
          <h1 className="text-2xl font-bold">Import</h1>
          <pre className="text-xs">{JSON.stringify(importData, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}
