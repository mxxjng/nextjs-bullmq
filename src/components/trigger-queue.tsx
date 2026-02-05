"use client";

export function TriggerQueue() {
    async function callMessagesQueue() {
        const response = await fetch("/api/messages", {
            method: "POST",
        });

        if (!response.ok) {
            throw new Error("Failed to trigger messages queue");
        }
        const data = await response.json();
        console.log(data);
    }

    async function callSapQueue() {
        const response = await fetch("/api/sap", {
            method: "POST",
        });
        if (!response.ok) {
            throw new Error("Failed to trigger sap queue");
        }
        const data = await response.json();
        console.log(data);
    }

    return (
        <div className="flex items-center gap-2 p-3">
            <button onClick={callMessagesQueue} className="bg-blue-500 text-white px-4 py-2 rounded-md">
                Trigger Messages Queue
            </button>
            <button onClick={callSapQueue} className="bg-green-500 text-white px-4 py-2 rounded-md">
                Trigger Sap Queue
            </button>
        </div>
    );
}