import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Asset, AssetWithStats, CryptoCoin } from "../types";
import { fakeFetchAssets, fakeFetchCrypto } from "../api";
import { percentDifference } from "../utils";

export function mapAssets(
  assets: Asset[],
  result: CryptoCoin[],
): AssetWithStats[] {
  return assets.map((asset) => {
    const coin = result.find((c) => c.id === asset.id);
    const coinPrice = coin?.price ?? asset.price;
    const coinName = coin?.name ?? asset.id;

    return {
      grow: asset.price < coinPrice,
      growPercent: percentDifference(asset.price, coinPrice),
      totalAmount: asset.amount * coinPrice,
      totalProfit: asset.amount * coinPrice - asset.amount * asset.price,
      name: coinName,
      ...asset,
    };
  });
}

export interface CryptoState {
  assets: AssetWithStats[];
  crypto: CryptoCoin[];
  loading: boolean;
  setLoading: (loading: boolean) => void;
  setCrypto: (crypto: CryptoCoin[]) => void;
  setAssets: (assets: AssetWithStats[]) => void;
  addAsset: (asset: Asset) => void;
  fetchInitialData: () => Promise<void>;
}

export const useCryptoStore = create<CryptoState>()(
  devtools(
    (set, get) => ({
      loading: false,
      crypto: [],
      assets: [],
      setLoading: (val) => set({ loading: val }),
      setCrypto: (val) => set({ crypto: val }),
      setAssets: (val) => set({ assets: val }),
      addAsset: (value) => {
        const { assets, crypto } = get();
        set({ assets: mapAssets([...assets, value], crypto), crypto });
      },
      fetchInitialData: async () => {
        set({ loading: true });

        try {
          const { result } = await fakeFetchCrypto();
          const assetsData = await fakeFetchAssets();
          const mapped = mapAssets(assetsData, result);
          set({ assets: mapped, crypto: result, loading: false });
        } catch (error) {
          set({ loading: false });
        }
      },
    }),
    { name: "CryptoStore" },
  ),
);

export const useCrypto = () => {
  const assets = useCryptoStore((state) => state.assets);
  const crypto = useCryptoStore((state) => state.crypto);
  const loading = useCryptoStore((state) => state.loading);
  const addAsset = useCryptoStore((state) => state.addAsset);
  const fetchInitialData = useCryptoStore((state) => state.fetchInitialData);
  return { assets, crypto, loading, addAsset, fetchInitialData };
};
