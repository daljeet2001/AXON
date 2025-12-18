"use client";
import { Appbar } from "@/components/Appbar";

import { Input } from "@/components/Input";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import axios from "axios";
import { useState } from "react";
import { BACKEND_URL } from "../config";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (

      <div className="flex justify-center items-center px-4 h-screen w-screen">
      

          {/* Right: Signup Form */}
          <div className="w-[300px] md:w-1/2 p-6 border rounded">
            <Input
              label={"Name"}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Your name"
            />
            <Input
              label={"Email"}
              onChange={(e) => setEmail(e.target.value)}
              type="text"
              placeholder="Your Email"
            />
            <Input
              label={"Password"}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Password"
            />
            <div className="pt-4">
              <PrimaryButton
                onClick={async () => {
                  const res = await axios.post(`${BACKEND_URL}/api/v1/user/signup`, {
                    username: email,
                    password,
                    name,
                  });
                  router.push("/login");
                }}
                size="big"
              >
                Get started free
              </PrimaryButton>
            </div>
          </div>
        </div>


  );
}
