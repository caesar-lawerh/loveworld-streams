"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Heart } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Error:", error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen flex items-center justify-center">
      <Card className="max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Heart className="h-12 w-12 text-primary fill-primary" />
          </div>
          <div className="flex items-center justify-center space-x-2 mb-2">
            <AlertCircle className="h-6 w-6 text-destructive" />
            <CardTitle>Something went wrong!</CardTitle>
          </div>
          <CardDescription>{error.message || "An unexpected error occurred"}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col space-y-2">
          <Button onClick={reset} className="w-full">Try again</Button>
          <Link href="/home">
            <Button variant="outline" className="w-full">Go Home</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}

