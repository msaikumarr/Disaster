"use client";

import React, { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export function RemoveAlertButton() {
  const [latestAlertId, setLatestAlertId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Listen for the latest alert
  React.useEffect(() => {
    const alertsQuery = query(collection(db, "alerts"), orderBy("timestamp", "desc"));
    const unsub = onSnapshot(alertsQuery, (snapshot) => {
      if (!snapshot.empty) {
        setLatestAlertId(snapshot.docs[0].id);
      } else {
        setLatestAlertId(null);
      }
    });
    return () => unsub();
  }, []);

  const handleRemove = async () => {
    if (!latestAlertId) return;
    setLoading(true);
    try {
      await deleteDoc(doc(db, "alerts", latestAlertId));
    } finally {
      setLoading(false);
    }
  };

  if (!latestAlertId) return null;

  return (
    <Button variant="destructive" size="sm" onClick={handleRemove} disabled={loading} className="ml-2">
      <Trash2 className="h-4 w-4 mr-1" />
      {loading ? "Removing..." : "Remove Alert"}
    </Button>
  );
}
