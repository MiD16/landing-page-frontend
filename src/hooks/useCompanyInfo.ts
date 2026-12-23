import { useEffect, useState } from 'react';
import { api, type CompanyInfo } from '../services/api';

export function useCompanyInfo() {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    api.getCompanyInfo()
      .then((data) => {
        if (!cancelled) setCompanyInfo(data);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { companyInfo, loading, error };
}
