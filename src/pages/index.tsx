import Link from 'next/link';

import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import { toggleAccess } from '@/redux/slices/uiSlice';

export default function HomePage() {
  const dispatch = useAppDispatch();

  const hasAccess = useAppSelector(
    (state) => state.ui.hasAccess
  );

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="space-y-4">
        <p>
          Current Access:{' '}
          <span className="font-semibold">
            {hasAccess ? 'Granted' : 'Denied'}
          </span>
        </p>

        <button
          onClick={() => dispatch(toggleAccess())}
          className="bg-blue-800 text-white px-4 py-2 rounded"
        >
          Toggle Access
        </button>

        <div>
          <Link
            href="/users"
            className="text-blue-600 underline"
          >
            Go To Users Page
          </Link>
        </div>
      </div>
    </div>
  );
}