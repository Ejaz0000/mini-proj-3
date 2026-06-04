import { ComponentType } from 'react';

import { useAppSelector } from '@/redux/hooks';

export function withAccess<P extends object>(
  WrappedComponent: ComponentType<P>
) {
  function ProtectedComponent(props: P) {
    const hasAccess = useAppSelector(
      (state) => state.ui.hasAccess
    );

    if (!hasAccess) {
      return (
        <div className="p-8">
          <h1 className="text-2xl text-red-500 font-bold">
            Access Denied
          </h1>

          <p className="mt-2">
            You do not have permission to view this page.
          </p>
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  }

  return ProtectedComponent;
}