"use client";

import { Input } from "@/components/Input";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import axios from "axios";
import { useState } from "react";
import { BACKEND_URL } from "../config";
import { useRouter } from "next/navigation";

export default function () {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  return (

    <div className="flex justify-center items-center px-4 h-screen w-screen">
   
    <div className="w-[300px] md:w-1/2 p-6 border rounded">
      <Input
        onChange={(e) => setEmail(e.target.value)}
        label={"Email"}
        type="text"
        placeholder="Your Email"
      />
      <Input
        onChange={(e) => setPassword(e.target.value)}
        label={"Password"}
        type="password"
        placeholder="Password"
      />
      <div className="pt-4">
        <PrimaryButton
          onClick={async () => {
            const res = await axios.post(`${BACKEND_URL}/api/v1/user/signin`, {
              username: email,
              password,
            });
            localStorage.setItem("token", res.data.token);
            router.push("/dashboard");
          }}
          size="big"
        >
          Login
        </PrimaryButton>
      </div>
    
  </div>
</div>

   
  );
}
