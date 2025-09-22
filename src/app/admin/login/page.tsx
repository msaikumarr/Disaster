"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ShieldCheck, LogIn } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

export default function AdminLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const adminDocRef = doc(db, "admins", values.email);
      const adminDoc = await getDoc(adminDocRef);

      if (adminDoc.exists()) {
        const adminData = adminDoc.data();
        // Compare entered password with stored password
        if (adminData.password === values.password) {
          if (typeof window !== 'undefined') {
            localStorage.setItem('userEmail', values.email);
            localStorage.setItem('userType', 'admin');
          }
          router.push("/admin/dashboard");
        } else {
          toast({
            variant: "destructive",
            title: "Invalid Credentials",
            description: "Please check your password and try again."
          });
        }
      } else {
        toast({
          variant: "destructive",
          title: "Admin Access Only",
          description: "This portal is for officials only. Please use the citizen login if you are not an admin."
        });
      }
    } catch (error) {
      console.error("Error logging in:", error);
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "An unexpected error occurred. Please try again."
      });
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Simple Navbar */}
      <nav className="bg-white shadow-md border-b border-gray-200">
        <div className="container mx-auto flex items-center justify-between p-4">
          <Link href="/" className="flex items-center space-x-3">
            <div className="bg-blue-800 p-2 rounded-lg">
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-900">Suraksha</h1>
              <p className="text-xs text-gray-500">Emergency Response Portal</p>
            </div>
          </Link>
          <div className="text-xs text-gray-500">
            Government of India
          </div>
        </div>
      </nav>

      {/* Login Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 py-8">
        <div className="w-full max-w-md">
        <Card className="shadow-2xl border border-gray-200">
          <CardHeader className="text-center space-y-4 bg-gradient-to-b from-blue-50 to-white rounded-t-lg">
            <div className="mx-auto h-16 w-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
              <ShieldCheck className="h-8 w-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900">Official Access</CardTitle>
              <CardDescription>
                Enter your admin credentials to access the admin dashboard
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {isClient ? (
              <>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium">Email Address</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="official@gov.in" 
                                className="h-12 border-gray-300 focus:border-blue-500"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium">Password</FormLabel>
                            <FormControl>
                              <Input 
                                type="password" 
                                className="h-12 border-gray-300 focus:border-blue-500"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        className="w-full h-12 font-semibold bg-blue-800 hover:bg-blue-900"
                      >
                        <LogIn className="mr-2 h-5 w-5" /> 
                        Login as Admin
                      </Button>
                    </div>
                  </form>
                </Form>
                <Separator className="my-6" />
                <div className="text-center text-sm text-gray-600">
                  Not an admin?{" "}
                  <Link href="/login" className="font-medium text-blue-800 hover:text-blue-900 underline">
                    Citizen Login
                  </Link>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center p-8">
                  <LogIn className="h-6 w-6 animate-spin text-blue-600" />
              </div>
            )}
          </CardContent>
        </Card>
        <div className="mt-6 text-center text-xs text-gray-500">
          <p>&copy; 2025 Government of India | National Disaster Management Authority</p>
          <p className="mt-1">Secured by SSL encryption</p>
        </div>
      </div>
      </div>
    </div>
  );
}
