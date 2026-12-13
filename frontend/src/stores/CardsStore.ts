import {Pinia, Store} from 'pinia-class-component';
import {ApiException, type CardVmV1} from 'pokecards-oas';
import {ApiStore} from '@/stores/ApiStore';

class Untracked {
  promises: Map<string, Promise<void>> = new Map();
  loadedCards: CardVmV1[] = [];
  failedCardUids: Set<string> = new Set();
}

@Store({
  id: 'CardsStore',
  name: 'CardsStore',
})
export class CardsStore extends Pinia {
  private get apiStore() {
    return new ApiStore();
  }

  //data
  private _loadingPromise: Promise<CardVmV1[]> | null = null;
  private _cards: CardVmV1[] = [];

  //getter
  get loading(): boolean {
    return this._loadingPromise !== null;
  }

  get cards(): CardVmV1[] {
    return this._cards;
  }

  get cardsByUid(): Map<string, CardVmV1> {
    return new Map(this.cards.map(e => [e.uid, e]));
  }

  get cardsByLanguageAndId(): Map<string, Map<string, CardVmV1>> {
    return new Map(
      Array.from(
        Map.groupBy(this.cards, e => e.language).entries(),
      ).map(([lang, sets]) => [lang, new Map(sets.map(s => [s.id, s]))]),
    );
  }

  //actions
  clear(): void {
    this._cards.splice(0);
  }

  setCards(cards: CardVmV1[]): void {
    this._cards.splice(0);
    this._cards.push(...cards);
  }

  rememberCard(card: CardVmV1): void {
    const index = this._cards.findIndex(e => e.uid === card.uid);
    if (index >= 0) {
      this._cards.splice(index, 1, card);
    } else {
      this._cards.push(card);
    }
  }

  rememberCards(cards: CardVmV1[]): void {
    const byUid = new Map<string, CardVmV1>(cards.map(e => [e.uid, e]));
    const newList = [...this._cards];

    // replace existing
    for (let i = 0; i < this._cards.length; i++) {
      if (byUid.has(newList[i]!.uid)) {
        newList[i] = byUid.get(this._cards[i]!.uid)!;
        byUid.delete(newList[i]!.uid);
      }
    }

    // add missing
    newList.push(...byUid.values());

    // set
    this.setCards(newList);
  }

  forgetCard(card: CardVmV1): void {
    const index = this._cards.findIndex(e => e.uid === card.uid);
    if (index >= 0) {
      this._cards.splice(index, 1);
    }
  }

  async reloadCardByUid(uid: string): Promise<void> {
    //use a variable pinia is not aware of, so no tracking is applied on that variable since we just use it for internal flow control
    const untracked: Untracked = ((this as any)['_untracked'] ??= new Untracked());

    if (untracked.failedCardUids.has(uid)) {
      return;
    }

    if (untracked.promises.has(uid)) {
      await untracked.promises.get(uid);
      return;
    }

    try {
      const future = this.apiStore.cardApi.getByUid(uid)
        .then(e => {
          untracked.loadedCards.push(e);
        });
      untracked.promises.set(uid, future);
      await future;
      untracked.promises.delete(uid);

      // console.log('reload single card ' + uid + '; jobs running ' + untracked.promises.size);
      if (untracked.promises.size == 0) {
        this.rememberCards(untracked.loadedCards);
        untracked.loadedCards.splice(0);
      }
    } catch (e) {
      console.error(e);
      untracked.promises.delete(uid);
      if (e instanceof ApiException) {
        untracked.failedCardUids.add(uid);
      }
    }
  }

  async reloadCardsByUids(uids: string[]): Promise<void> {
    try {
      //split requests
      const prefixLength = 100;
      const paramLength = 8 + 4 + 4 + 4 + 12 + 4 + '&uid='.length;
      const maxParamCountPerRequest = Math.floor((8000 - prefixLength) / paramLength);
      const uidBatches = Array.from(new Array(Math.ceil(uids.length / maxParamCountPerRequest)))
        .map((_, i) => uids.slice(i * maxParamCountPerRequest, Math.min((i + 1) * maxParamCountPerRequest, uids.length)));
      const requests = uidBatches.map(uidBatch => this.apiStore.cardApi.list(uidBatch));

      const cards = (await Promise.all(requests)).flatMap(e => e);
      this.rememberCards(cards);
    } catch (e) {
      console.error(e);
    }
  }

  // async reload(force: boolean = false): Promise<void> {
  //   if (this._loadingPromise) {
  //     await this._loadingPromise;
  //     if (!force) {// when force is true, wait for the current operation to complete, then reload
  //       return;
  //     }
  //   }
  //
  //   try {
  //     this._loadingPromise = this.apiStore.cardApi.list();
  //     const cards = await this._loadingPromise;
  //     this.setCards(cards);
  //   } catch (err) {
  //     this.clear();
  //   } finally {
  //     this._loadingPromise = null;
  //   }
  // }
  //
  // async loadIfAbsent(): Promise<void> {
  //   if (this._cards.length > 0) {
  //     return;
  //   }
  //   return await this.reload();
  // }
}