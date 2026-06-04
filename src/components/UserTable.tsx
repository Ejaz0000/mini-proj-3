import { User } from "@/types/users";

interface Props {
  users: User[];
  selectedUserId: number | null;
  onSelect: (id: number) => void;
}

export default function UserTable({ users, selectedUserId, onSelect }: Props) {
  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th className="border p-2">ID</th>
          <th className="border p-2">Name</th>
          <th className="border p-2">Email</th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <tr
            key={user.id}
            onClick={() => onSelect(user.id)}
            className={
              user.id === selectedUserId
                ? "bg-blue-100 cursor-pointer text-blue-900"
                : "cursor-pointer"
            }
          >
            <td className="border p-2">{user.id}</td>

            <td className="border p-2">{user.name}</td>

            <td className="border p-2">{user.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
