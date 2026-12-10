import type IJob from './IJob';
import CardRepository from '../repository/CardRepository';
import UserCardRepository from '../repository/UserCardRepository';
import UserRepository from '../repository/UserRepository';
import type Card from '../models/db/Card';

export default class UserCardsVariantMigrateJob implements IJob<void> {
  private cardsRepo: CardRepository;
  private userCardsRepo: UserCardRepository;
  private userRepo: UserRepository;
  private lock: boolean = false;
  private updatedCardCount = 0;

  constructor() {
    this.cardsRepo = new CardRepository();
    this.userCardsRepo = new UserCardRepository();
    this.userRepo = new UserRepository();
  }

  get scheduleAtStartup(): boolean {
    return true;
  }

  get schedule(): Date | string {
    return '0 0 0 * * *'; //every day
  }

  async execute(): Promise<void> {
    if (this.lock) {
      return;
    }
    this.lock = true;
    this.updatedCardCount = 0;
    try {
      await this.updateCards();
    } finally {
      console.log('[UserCardsVariantMigrateJob] Updated ' + this.updatedCardCount + ' user cards');
      this.lock = false;
    }
  }

  private async updateCards(): Promise<void> {
    const cards = await this.cardsRepo.getAll();
    const users = await this.userRepo.getAll();
    const cardsByUid = new Map<string, Card>(cards.map(e => [e.uid, e]));

    for (let user of users) {
      const userCards = await this.userCardsRepo.getAll(user.id);
      for (let userCard of userCards) {
        const card = cardsByUid.get(userCard.cardUid);
        if (card
          && card.variants_detailed.length > 0
          && !card.variants_detailed.some(e => e.variantId === userCard.variant)) { //migrate only once
          //find matching detailed variant
          const newVariant = card.variants_detailed.filter(vd =>
            vd.type === userCard.variant
            && vd.size === 'standard'
            && !vd.foil
            && !vd.stamp);
          if (newVariant.length !== 1) {
            continue;
          }

          userCard.variant = newVariant[0]!.variantId;
          await this.userCardsRepo.update(userCard);
          this.updatedCardCount++;
        }
      }
    }
  }
}