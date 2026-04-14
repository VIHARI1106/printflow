import { useState } from "react";
import API from "@/api/axios";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  function update(key, value) {
    setForm({ ...form, [key]: value });
  }

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      if (res.data.user) {
        toast({ title: "Success", description: "Account created" });
        window.location.href = "/login";
      } else {
        toast({ title: "Error", description: res.data.error });
      }
    } catch (err) {
      toast({ title: "Error", description: "Registration failed" });
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="w-96 dark:bg-gray-800">
        <CardHeader>
          <h2 className="text-xl font-semibold text-center">Register</h2>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={submit}>
            <Input
              placeholder="Name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
            <Input
              placeholder="Email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
            <Input
              placeholder="Password"
              type="password"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
            />

            <Button className="w-full">Register</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
