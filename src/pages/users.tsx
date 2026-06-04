import UserTable from "@/components/UserTable";

import { withAccess } from "@/hoc/withAccess";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";

import { setSelectedUser } from "@/redux/slices/uiSlice";

import { useGetUsersQuery } from "@/redux/services/usersApi";

function UsersPage() {
  const dispatch = useAppDispatch();

  const selectedUserId = useAppSelector((state) => state.ui.selectedUserId);

  const { data: users, isLoading, error } = useGetUsersQuery();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error loading users</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Users</h1>

      <UserTable
        users={users ?? []}
        selectedUserId={selectedUserId}
        onSelect={(id) => dispatch(setSelectedUser(id))}
      />
    </div>
  );
}

export default withAccess(UsersPage);
