import dynamic from "next/dynamic";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const Map = dynamic(() => import("./MapView"), { ssr: false });

export default function CommunityMapModal({ open, onClose }: { open: boolean, onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Community Help Map</CardTitle>
        </CardHeader>
        <CardContent>
          <Map />
          <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded" onClick={onClose}>Close</button>
        </CardContent>
      </Card>
    </div>
  );
}
