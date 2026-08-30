'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Campaign } from '@/types';
import { seedCampaigns, offices } from '@/data/seed';

const CAMPAIGNS_STORAGE_KEY = 'targeter-campaigns';
const OFFICE_STORAGE_KEY = 'targeter-current-office';

type CampaignsContextValue = {
  campaigns: Campaign[];
  addCampaign: (campaign: Campaign) => void;
  updateCampaign: (id: string, updates: Partial<Campaign>) => void;
  currentOfficeId: string;
  setCurrentOfficeId: (officeId: string) => void;
};

const CampaignsContext = createContext<CampaignsContextValue | undefined>(undefined);

export function CampaignsProvider({ children }: { children: ReactNode }) {
  const [campaigns, setCampaigns] = useState<Campaign[]>(seedCampaigns);
  const [currentOfficeId, setCurrentOfficeId] = useState<string>(offices[0].id);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedCampaigns = localStorage.getItem(CAMPAIGNS_STORAGE_KEY);
    if (storedCampaigns) {
      setCampaigns(JSON.parse(storedCampaigns));
    }
    const storedOffice = localStorage.getItem(OFFICE_STORAGE_KEY);
    if (storedOffice) {
      setCurrentOfficeId(storedOffice);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(CAMPAIGNS_STORAGE_KEY, JSON.stringify(campaigns));
    }
  }, [campaigns, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(OFFICE_STORAGE_KEY, currentOfficeId);
    }
  }, [currentOfficeId, isLoaded]);

  function addCampaign(campaign: Campaign) {
    setCampaigns((prev) => [...prev, campaign]);
  }

  function updateCampaign(id: string, updates: Partial<Campaign>) {
    setCampaigns((prev) =>
      prev.map((campaign) => (campaign.id === id ? { ...campaign, ...updates } : campaign))
    );
  }

  return (
    <CampaignsContext.Provider
      value={{ campaigns, addCampaign, updateCampaign, currentOfficeId, setCurrentOfficeId }}
    >
      {children}
    </CampaignsContext.Provider>
  );
}

export function useCampaigns() {
  const context = useContext(CampaignsContext);
  if (!context) {
    throw new Error('useCampaigns must be used within a CampaignsProvider');
  }
  return context;
}