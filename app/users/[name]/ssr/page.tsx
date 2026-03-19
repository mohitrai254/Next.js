import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react";

export default async function UsersPage() {
  console.log("Rendering UsersPage on the server...");
  const res = await fetch("https://dummyjson.com/users");
  const data = await res.json();

  return (
    <div>
      {data.users.map((user: { id: Key | null | undefined; firstName: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }) => (
        <p key={user.id}>{user.firstName}</p>
      ))}
    </div>
  );
}