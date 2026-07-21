import { useEffect, type ReactNode } from 'react';
import { configureRequest } from '@/lib/request';
import { useAuthStore } from '@/stores/auth';

interface Props {
  children: ReactNode;
}

export function AuthProvider({ children }: Props) {
  const accessToken = useAuthStore((s) => s.accessToken);
  const setLoading = useAuthStore((s) => s.setLoading);

  useEffect(() => {
    configureRequest({
      getToken: () => useAuthStore.getState().accessToken,
      refresh: async () => {
        // Implement token refresh logic here
        return null;
      },
    });
  }, [accessToken]);

  useEffect(() => {
    // Initialize auth — implement your session recovery here
    setLoading(false);
  }, [setLoading]);

  return <>{children}</>;
}
