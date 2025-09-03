import UserCard from "@/components/user-card";
import { IUser } from "@/types/types";
import { notFound } from "next/navigation";
import React from "react";

export async function generateStaticParams() {
  const users = await fetch(`${process.env.NEXT_APP_API_URL!}`).then((res) =>
    res.json()
  );

  return users.map((user: IUser) => ({ id: user.id }));
}

export default async function User({
  params,
}: {
  params: Promise<{ userId: number }>;
}) {
  const id = (await params).userId;

  const fetchUserById = async (id: number) => {
    const res = await fetch(`${process.env.NEXT_APP_API_URL!}/${id}`);
    const data = await res.json();
    if (!res.ok) {
      return notFound();
    }
    return data;
  };

  const userData = await fetchUserById(id);
  //   console.log(userData);

  return (
    <div className="p-5">
      <UserCard user={userData} />
    </div>
  );
}
