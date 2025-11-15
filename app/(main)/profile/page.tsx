"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getWatchHistory } from "@/lib/watchHistory";
import { getFilmById } from "@/data/mockFilms";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Edit2, Save, X, Clock, Film } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [watchHistory, setWatchHistory] = useState(
    user ? getWatchHistory(user.id) : []
  );

  // Listen for watch history changes
  useEffect(() => {
    const handleHistoryChange = () => {
      if (user) {
        setWatchHistory(getWatchHistory(user.id));
      }
    };
    
    window.addEventListener("watch-history-changed", handleHistoryChange);
    // Initial load
    if (user) {
      setWatchHistory(getWatchHistory(user.id));
    }
    
    return () => window.removeEventListener("watch-history-changed", handleHistoryChange);
  }, [user]);

  const historyFilms = watchHistory
    .map((h) => ({ history: h, film: getFilmById(h.filmId) }))
    .filter((item) => item.film !== undefined)
    .sort((a, b) => new Date(b.history.watchedAt).getTime() - new Date(a.history.watchedAt).getTime());

  const handleSave = () => {
    // In a real app, this would update the user profile
    setIsEditing(false);
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setIsEditing(false);
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-muted-foreground mb-4">Please log in to view your profile.</p>
        <Link href="/login">
          <Button>Login</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-6">
          <User className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Profile</h1>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>Manage your account settings</CardDescription>
              </div>
              {!isEditing ? (
                <Button variant="outline" onClick={() => setIsEditing(true)}>
                  <Edit2 className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              ) : (
                <div className="flex space-x-2">
                  <Button variant="outline" onClick={handleCancel}>
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="relative w-20 h-20 rounded-full overflow-hidden bg-muted">
                {user.avatar ? (
                  <Image src={user.avatar} alt={user.name} fill className="object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="h-10 w-10 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                {isEditing ? (
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                ) : (
                  <h2 className="text-2xl font-semibold">{user.name}</h2>
                )}
                <p className="text-muted-foreground">{user.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Watch History */}
      <div>
        <div className="flex items-center space-x-2 mb-6">
          <Clock className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold">Watch History</h2>
        </div>

        {historyFilms.length > 0 ? (
          <div className="space-y-4">
            {historyFilms.map(({ history, film }) => (
              <Card key={history.id}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <Link href={`/film/${film!.id}`} className="flex-shrink-0">
                      <div className="relative w-24 h-36 rounded overflow-hidden bg-muted">
                        <Image
                          src={film!.poster}
                          alt={film!.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </Link>
                    <div className="flex-1">
                      <Link href={`/film/${film!.id}`}>
                        <h3 className="text-lg font-semibold hover:text-primary mb-2">
                          {film!.title}
                        </h3>
                      </Link>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>
                            Watched {new Date(history.watchedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Film className="h-4 w-4" />
                          <span>{history.progress}% watched</span>
                        </div>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${history.progress}%` }}
                        />
                      </div>
                      <div className="mt-4">
                        <Link href={`/watch/${film!.id}`}>
                          <Button size="sm">Continue Watching</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>You haven&apos;t watched any content yet.</p>
              <Link href="/browse" className="text-primary hover:underline mt-2 inline-block">
                Start watching
              </Link>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="mt-8">
        <Button variant="destructive" onClick={logout}>
          Logout
        </Button>
      </div>
    </div>
  );
}

