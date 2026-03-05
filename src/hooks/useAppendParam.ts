/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

export function useQueryParams() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const entries = useMemo(
    () => Object.fromEntries(searchParams.entries()),
    [searchParams]
  );

  const setQueryParams = (values: Record<string, any>) => {
    const params = new URLSearchParams(searchParams.toString());
    const queries = { ...entries, ...values };

    Object.entries(queries).forEach(([key, value]) => {
      if (!value) {
        params.delete(key);
        return;
      }
      params.set(key, String(value));
    });

    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  return { entries, setQueryParams };
}