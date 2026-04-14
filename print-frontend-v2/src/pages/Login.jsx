import { useState } from "react";
import API from "@/api/axios";
import { useAuth } from "@/context/AuthContext";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      if (res.data.token) {
        login(res.data.token, res.data.user);
        toast({ title: "Success", description: "Logged in successfully" });
        window.location.href = "/";
      } else {
        toast({ title: "Error", description: res.data.error });
      }
    } catch (err) {
      toast({ title: "Error", description: "Login failed" });
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="w-96 dark:bg-gray-800">
        <CardHeader>
          <h2 className="text-xl font-semibold text-center">Login</h2>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={submit}>
            <Input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button className="w-full" type="submit">
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
