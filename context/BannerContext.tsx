import { createContext, useContext, useState } from 'react';

type BannerContextType = {
  message: string;
  showBanner: (msg: string) => void;
  hideBanner: () => void;
};

const BannerContext = createContext<BannerContextType | null>(null);

export function BannerProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState('');

  return (
    <BannerContext.Provider
      value={{
        message,
        showBanner: (msg: string) => setMessage(msg),
        hideBanner: () => setMessage(''),
      }}
    >
      {children}
    </BannerContext.Provider>
  );
}

export function useBanner() {
  const ctx = useContext(BannerContext);
  if (!ctx) {
    throw new Error('useBanner must be used inside BannerProvider');
  }
  return ctx;
}
