import type { NextApiRequest, NextApiResponse } from 'next';

import { User } from '@/types/users';

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<User[]>
) {
  const users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
    },
    {
      id: 3,
      name: 'Alice Brown',
      email: 'alice@example.com',
    },
  ];

  res.status(200).json(users);
}