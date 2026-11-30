import { useSyncExternalStore } from 'react';
import { TickerData } from '../types/trading';

type Listener = () => void;

class TickerStore {
  private map: Record<string, TickerData> = {};
  private symListeners = new Map<string, Set<Listener>>();
  private globalListeners = new Set<Listener>();
  private globalNotifyScheduled = false;

  get(sym: string): TickerData | undefined {
    return this.map[sym];
  }

  getSnapshot(): Record<string, TickerData> {
    return this.map;
  }

  setTicker(sym: string, updater: TickerData | ((prev: TickerData | undefined) => TickerData | undefined)) {
    const prev = this.map[sym];
    const next = typeof updater === 'function' ? updater(prev) : updater;
    if (!next || next === prev) return;
    this.map[sym] = next;
    this.notifySymbol(sym);
    this.scheduleGlobalNotify();
  }

  batchSetTickers(updates: Record<string, TickerData>) {
    const changedSyms: string[] = [];
    for (const sym of Object.keys(updates)) {
      const next = updates[sym];
      const prev = this.map[sym];
      if (
        !prev ||
        prev.last !== next.last ||
        prev.chg !== next.chg ||
        prev.pct !== next.pct ||
        prev.high !== next.high ||
        prev.low !== next.low ||
        prev.vol !== next.vol ||
        prev.baseVol !== next.baseVol ||
        prev.dailyOpen !== next.dailyOpen
      ) {
        this.map[sym] = next;
        changedSyms.push(sym);
      }
    }
    if (!changedSyms.length) return;
    for (const sym of changedSyms) {
      this.notifySymbol(sym);
    }
    this.scheduleGlobalNotify();
  }

  subscribeSymbol(sym: string, listener: Listener): () => void {
    let set = this.symListeners.get(sym);
    if (!set) {
      set = new Set();
      this.symListeners.set(sym, set);
    }
    set.add(listener);
    return () => {
      const cur = this.symListeners.get(sym);
      if (cur) {
        cur.delete(listener);
        if (cur.size === 0) this.symListeners.delete(sym);
      }
    };
  }

  subscribeGlobal(listener: Listener): () => void {
    this.globalListeners.add(listener);
    return () => {
      this.globalListeners.delete(listener);
    };
  }

  private notifySymbol(sym: string) {
    const listeners = this.symListeners.get(sym);
    if (!listeners || listeners.size === 0) return;
    listeners.forEach((cb) => cb());
  }

  private scheduleGlobalNotify() {
    if (this.globalListeners.size === 0 || this.globalNotifyScheduled) return;
    this.globalNotifyScheduled = true;
    queueMicrotask(() => {
      this.globalNotifyScheduled = false;
      if (this.globalListeners.size === 0) return;
      // Shallow clone reference only when global subscribers exist
      this.map = { ...this.map };
      this.globalListeners.forEach((cb) => cb());
    });
  }
}

export const tickerStore = new TickerStore();

export function useTicker(sym: string): TickerData | undefined {
  return useSyncExternalStore(
    (cb) => tickerStore.subscribeSymbol(sym, cb),
    () => tickerStore.get(sym),
    () => tickerStore.get(sym)
  );
}

export function useTickerMap(enabled = true): Record<string, TickerData> {
  return useSyncExternalStore(
    (cb) => (enabled ? tickerStore.subscribeGlobal(cb) : () => {}),
    () => tickerStore.getSnapshot(),
    () => tickerStore.getSnapshot()
  );
}
