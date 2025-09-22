"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Handshake, HandHeart, MapPinned, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { useState, useEffect } from "react";
import CommunityMapModal from "./CommunityMapModal";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, query, orderBy, onSnapshot } from "firebase/firestore";

function CommunityHelp() {
  const { toast } = useToast();
  const [message, setMessage] = useState("");
  const [type, setType] = useState<"offer" | "request" | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [helpList, setHelpList] = useState<any[]>([]);
  const [mapOpen, setMapOpen] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "communityHelp"), orderBy("timestamp", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setHelpList(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const handleSubmit = async () => {
    if (!type || !message.trim()) return;
    setSubmitting(true);
    try {
      await addDoc(collection(db, "communityHelp"), {
        type,
        message,
        timestamp: serverTimestamp(),
        // Optionally add user info here
      });
      toast({ title: type === "offer" ? "Help Offered" : "Request Sent", description: "Your post is now visible to the community." });
      setMessage("");
      setType(null);
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Could not submit. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Handshake className="h-5 w-5" />
          Community Help
        </CardTitle>
        <CardDescription>Offer or request help from your community. Posts are visible to all users.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2 mb-2">
          <Button variant={type === "offer" ? "default" : "outline"} onClick={() => setType("offer")}>
            <HandHeart className="h-5 w-5 mr-1 text-green-500" /> I Can Help
          </Button>
          <Button variant={type === "request" ? "default" : "outline"} onClick={() => setType("request")}>
            <Handshake className="h-5 w-5 mr-1 text-blue-500" /> I Need Help
          </Button>
        </div>
        {type && (
          <div className="flex flex-col gap-2">
            <textarea
              className="border rounded p-2 w-full min-h-[60px]"
              placeholder={type === "offer" ? "Describe how you can help..." : "Describe what help you need..."}
              value={message}
              onChange={e => setMessage(e.target.value)}
              maxLength={200}
            />
            <Button onClick={handleSubmit} disabled={submitting || !message.trim()}>
              {submitting ? "Posting..." : type === "offer" ? "Post Offer" : "Post Request"}
            </Button>
          </div>
        )}
        <div className="mt-4">
          <h4 className="font-semibold mb-2 text-sm text-gray-700">Recent Community Posts</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {helpList.length === 0 && <div className="text-xs text-gray-400">No posts yet.</div>}
            {helpList.map((item) => (
              <div key={item.id} className="flex items-start gap-2 p-2 rounded border bg-gray-50">
                <div className="pt-1">
                  {item.type === "offer" ? <HandHeart className="h-4 w-4 text-green-500" /> : <Handshake className="h-4 w-4 text-blue-500" />}
                </div>
                <div className="flex-1">
                  <div className="text-xs text-gray-700 mb-1">{item.type === "offer" ? "Offer to Help" : "Request for Help"}</div>
                  <div className="text-sm text-gray-900">{item.message}</div>
                  <div className="text-[10px] text-gray-400 mt-1">{item.timestamp?.toDate?.().toLocaleString?.() || "Just now"}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative aspect-video w-full rounded-md overflow-hidden border mt-4">
          <Image src="https://picsum.photos/seed/map/400/225" alt="Map of help requests" fill style={{objectFit: 'cover'}} data-ai-hint="map satellite" />
          <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
            <Button variant="secondary" onClick={() => setMapOpen(true)}>
              <MapPinned className="mr-2 h-4 w-4" />
              Open Map View
            </Button>
          </div>
          <CommunityMapModal open={mapOpen} onClose={() => setMapOpen(false)} />
        </div>
      </CardContent>
    </Card>
  );
}

export default CommunityHelp;
