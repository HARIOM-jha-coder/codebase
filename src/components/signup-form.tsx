
"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";

export function SignupForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [usernameStatus, setUsernameStatus] = useState<"idle" | "checking" | "available" | "taken">("idle");

  const router = useRouter();
  const { toast } = useToast();
  const debouncedUsername = useDebounce(username, 500);

  const checkUsername = useCallback(() => {
    if (!debouncedUsername) {
      setUsernameStatus("idle");
      return;
    }
    setUsernameStatus("checking");
    setTimeout(() => {
        try {
            const users = JSON.parse(localStorage.getItem("users") || "[]");
            const userExists = users.some((u: any) => u.username.toLowerCase() === debouncedUsername.toLowerCase());
            setUsernameStatus(userExists ? "taken" : "available");
        } catch(e) {
            setUsernameStatus("idle");
        }
    }, 500);
  }, [debouncedUsername]);

  useEffect(() => {
    checkUsername();
  }, [debouncedUsername, checkUsername]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(usernameStatus !== "available") {
        toast({ title: "Username Not Available", description: "Please choose a different username.", variant: "destructive" });
        return;
    }

    setLoading(true);

    setTimeout(() => {
      try {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const newUser = { username, password };
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("user", JSON.stringify(newUser));

        toast({ title: "Account Created", description: "You have been successfully signed up!" });
        router.push("/home");
      } catch (e) {
        toast({ title: "Signup Failed", description: "An unexpected error occurred.", variant: "destructive" });
      } finally {
        setLoading(false);
      }
    }, 1000);
  };
  
  const getUsernameMessage = () => {
    switch (usernameStatus) {
        case "checking": return <p className="text-sm text-muted-foreground flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin"/>Checking availability...</p>;
        case "available": return <p className="text-sm text-green-600 flex items-center gap-2"><CheckCircle className="h-4 w-4"/>Username is available!</p>;
        case "taken": return <p className="text-sm text-destructive flex items-center gap-2"><XCircle className="h-4 w-4"/>Username is already taken.</p>;
        default: return null;
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="username">Username</Label>
        <Input
          id="username"
          type="text"
          placeholder="choose_a_username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          disabled={loading}
        />
        <div className="h-5">{getUsernameMessage()}</div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={loading}
          minLength={6}
        />
        <p className="text-xs text-muted-foreground">Must be at least 6 characters.</p>
      </div>
      <Button type="submit" disabled={loading || usernameStatus !== 'available'}>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Sign Up
      </Button>
    </form>
  );
}
