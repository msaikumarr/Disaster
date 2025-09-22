"use client";

import { AppHeader } from "@/components/shared/AppHeader";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { doc, getDoc, collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SosFeed } from "@/components/admin/SosFeed";
import { UserStatusTable } from "@/components/admin/UserStatusTable";
import { AlertBroadcaster } from "@/components/admin/AlertBroadcaster";
import { RemoveAlertButton } from "@/components/admin/RemoveAlertButton";
import { ReportsFeed } from "@/components/admin/ReportsFeed";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useState as useReactState } from "react";
import { BarChart, Users, AlertTriangle, Loader2 } from "lucide-react";
import { ResponsiveContainer, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart as RechartsBarChart } from 'recharts';

interface UserData {
  status?: string;
  id: string;
}

interface StatusCounts {
  Safe: number;
  Emergency: number;
  Rescued: number;
  Missing: number;
  Unknown: number;
}

import { addDoc, collection as firestoreCollection } from "firebase/firestore";

function RegisterHelpCentreModal({ open, onClose }: { open: boolean, onClose: () => void }) {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!name.trim() || !location.trim() || !phone.trim()) {
      setError("Name, location, and phone are required.");
      return;
    }
    setLoading(true);
    try {
      await addDoc(firestoreCollection(db, "help_centres"), {
        name: name.trim(),
        location: location.trim(),
        phone: phone.trim(),
        lat: lat.trim() ? parseFloat(lat) : null,
        lng: lng.trim() ? parseFloat(lng) : null,
        createdAt: new Date().toISOString(),
      });
      setSuccess("Help centre registered successfully!");
      setName(""); setLocation(""); setPhone(""); setLat(""); setLng("");
    } catch (err) {
      setError("Failed to register help centre. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Register Help Centre</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium mb-1">Name<span className="text-red-500">*</span></label>
            <input className="w-full border rounded px-3 py-2" value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div>
            <label className="block font-medium mb-1">Location/Address<span className="text-red-500">*</span></label>
            <input className="w-full border rounded px-3 py-2" value={location} onChange={e => setLocation(e.target.value)} required />
          </div>
          <div>
            <label className="block font-medium mb-1">Phone Number<span className="text-red-500">*</span></label>
            <input className="w-full border rounded px-3 py-2" value={phone} onChange={e => setPhone(e.target.value)} required />
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block font-medium mb-1">Latitude (optional)</label>
              <input className="w-full border rounded px-3 py-2" value={lat} onChange={e => setLat(e.target.value)} type="number" step="any" />
            </div>
            <div className="flex-1">
              <label className="block font-medium mb-1">Longitude (optional)</label>
              <input className="w-full border rounded px-3 py-2" value={lng} onChange={e => setLng(e.target.value)} type="number" step="any" />
            </div>
          </div>
          {error && <div className="text-red-600 text-sm">{error}</div>}
          {success && <div className="text-green-600 text-sm">{success}</div>}
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" className="px-4 py-2 bg-gray-200 rounded" onClick={onClose} disabled={loading}>Close</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition" disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const [helpCentreModalOpen, setHelpCentreModalOpen] = useReactState(false);
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(true);
  const [totalUsers, setTotalUsers] = useState(0);
  const [activeSOS, setActiveSOS] = useState(0);
  const [safeUsers, setSafeUsers] = useState(0);
  const [statusCounts, setStatusCounts] = useState<StatusCounts>({
    Safe: 0,
    Emergency: 0,
    Rescued: 0,
    Missing: 0,
    Unknown: 0
  });

  // Status types configuration
  const statusTypes = [
    { key: 'Safe', color: '#22c55e' },
    { key: 'Emergency', color: '#ef4444' },
    { key: 'Rescued', color: '#3b82f6' },
    { key: 'Missing', color: '#f59e0b' },
    { key: 'Unknown', color: '#6b7280' },
  ];

  // Check admin access
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        if (typeof window === 'undefined') return;
        
        const email = localStorage.getItem('userEmail');
        if (!email) {
          router.replace('/login');
          return;
        }

        const adminDocRef = doc(db, 'admins', email);
        const adminDoc = await getDoc(adminDocRef);
        
        if (!adminDoc.exists()) {
          console.log('Admin access denied for email:', email);
          router.replace('/login');
          return;
        }

        console.log('Admin access granted for:', email);
        setChecking(false);
      } catch (error) {
        console.error('Error checking admin access:', error);
        router.replace('/login');
      }
    };

    checkAdmin();
  }, [router]);

  // Fetch live user data and update counts
  useEffect(() => {
    if (checking || !db) return;

    console.log('Setting up Firebase listener...');
    
    const unsubUsers = onSnapshot(
      collection(db, "users"),
      (snapshot) => {
        console.log('Firebase snapshot received, size:', snapshot.size);
        
        setTotalUsers(snapshot.size);
        
        // Initialize counts
        const counts: StatusCounts = {
          Safe: 0,
          Emergency: 0,
          Rescued: 0,
          Missing: 0,
          Unknown: 0
        };

        // Process each user document
        const debugUsers: Array<{id: string, status: string, raw: any}> = [];
        
        snapshot.docs.forEach((doc) => {
          const data = doc.data();
          const statusRaw = data.status;
          let status = 'unknown';
          
          // Normalize status
          if (typeof statusRaw === 'string' && statusRaw.trim()) {
            status = statusRaw.trim().toLowerCase();
          }
          
          debugUsers.push({ 
            id: doc.id, 
            status, 
            raw: statusRaw 
          });

          // Count statuses
          switch (status) {
            case 'safe':
              counts.Safe++;
              break;
            case 'emergency':
              counts.Emergency++;
              break;
            case 'rescued':
              counts.Rescued++;
              break;
            case 'missing':
              counts.Missing++;
              break;
            default:
              counts.Unknown++;
              break;
          }
        });

        console.log('Processed users:', debugUsers);
        console.log('Final counts:', counts);

        // Update state
        setStatusCounts(counts);
        setSafeUsers(counts.Safe);
        setActiveSOS(counts.Emergency);
        setLoading(false);
      },
      (error) => {
        console.error('Error in Firebase listener:', error);
        setLoading(false);
      }
    );

    // Cleanup function
    return () => {
      console.log('Cleaning up Firebase listener');
      unsubUsers();
    };
  }, [checking]);

  // Generate chart data
  const analyticsData = statusTypes.map(({ key, color }) => ({
    name: key,
    count: statusCounts[key as keyof StatusCounts] || 0,
    fill: color,
  }));

  if (checking) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="text-lg">Checking admin access...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        {/* Register Help Centre Button */}
        <div className="flex justify-end mb-4">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            onClick={() => setHelpCentreModalOpen(true)}
          >
            Register Help Centre
          </button>
        </div>
        <RegisterHelpCentreModal open={helpCentreModalOpen} onClose={() => setHelpCentreModalOpen(false)} />
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="broadcast">Broadcast Alert</TabsTrigger>
            <TabsTrigger value="reports">User Reports</TabsTrigger>
          </TabsList>
          
          <TabsContent value="dashboard">
            <div className="grid gap-6 md:gap-8">
              {/* Summary Cards */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : totalUsers}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Live user count
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active SOS Signals</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-destructive">
                      {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : activeSOS}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Live emergencies
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Users Marked Safe</CardTitle>
                    <Users className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-500">
                      {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : safeUsers}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Live safe users
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Chart and SOS Feed */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
                <Card className="lg:col-span-3">
                  <CardHeader>
                    <CardTitle>User Status Overview</CardTitle>
                    <CardDescription>
                      A real-time summary of user-reported statuses.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="h-[300px] w-full">
                    {loading ? (
                      <div className="flex items-center justify-center h-full">
                        <Loader2 className="h-8 w-8 animate-spin" />
                      </div>
                    ) : (
                      <ResponsiveContainer>
                        <RechartsBarChart data={analyticsData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis 
                            dataKey="name" 
                            stroke="hsl(var(--foreground))" 
                            fontSize={12} 
                          />
                          <YAxis 
                            stroke="hsl(var(--foreground))" 
                            fontSize={12} 
                          />
                          <Tooltip
                            contentStyle={{
                              background: "hsl(var(--background))",
                              border: "1px solid hsl(var(--border))",
                              color: "hsl(var(--foreground))",
                            }}
                            formatter={(value, name) => [value, `${name} Users`]}
                          />
                          <Bar dataKey="count" radius={[4, 4, 0, 0]} />
                        </RechartsBarChart>
                      </ResponsiveContainer>
                    )}
                  </CardContent>
                </Card>
                
                <div className="lg:col-span-2">
                  <SosFeed />
                </div>
              </div>

              {/* User Status Table */}
              <UserStatusTable />
            </div>
          </TabsContent>

          <TabsContent value="broadcast">
            <div className="flex flex-col gap-4">
              <AlertBroadcaster />
              <RemoveAlertButton />
            </div>
          </TabsContent>

          <TabsContent value="reports">
            <ReportsFeed />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}