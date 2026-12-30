import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { api } from "./api";
import {
  DEFAULT_SITE,
  GROUPS,
  MACHINERY,
  WORKS,
  type Machine,
  type ServiceGroup,
  type SiteInfo,
  type Work,
} from "./data";

type SiteDataValue = {
  site: SiteInfo;
  groups: ServiceGroup[];
  works: Work[];
  machinery: Machine[];
  refresh: () => Promise<void>;
};

const SiteDataContext = createContext<SiteDataValue>({
  site: DEFAULT_SITE,
  groups: GROUPS,
  works: WORKS,
  machinery: MACHINERY,
  refresh: async () => {},
});

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [site, setSite] = useState<SiteInfo>(DEFAULT_SITE);
  const [groups, setGroups] = useState<ServiceGroup[]>(GROUPS);
  const [works, setWorks] = useState<Work[]>(WORKS);
  const [machinery, setMachinery] = useState<Machine[]>(MACHINERY);

  const refresh = useCallback(async () => {
    try {
      const data = await api.bootstrap();
      if (data.site) setSite(data.site);
      if (Array.isArray(data.services) && data.services.length > 0) setGroups(data.services);
      if (Array.isArray(data.works) && data.works.length > 0) setWorks(data.works);
      if (Array.isArray(data.machinery) && data.machinery.length > 0) setMachinery(data.machinery);
    } catch {
      // Keep default fallback content so visual layout stays intact while offline
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <SiteDataContext.Provider value={{ site, groups, works, machinery, refresh }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
