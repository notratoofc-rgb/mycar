import {
  birthdayMessage,
  followUpMessage,
  purchaseAnniversaryMessage,
} from "./messages";
import type { CustomerRow } from "./types";

export type TodayActionType = "birthday" | "purchase_anniversary" | "follow_up";

export interface TodayItem {
  key: string;
  customerId: string;
  name: string;
  phone: string;
  reason: string;
  type: TodayActionType;
  message: string;
}

function sameMonthDay(a: Date, b: Date): boolean {
  return a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function fullYearsSince(from: Date, to: Date): number {
  let y = to.getFullYear() - from.getFullYear();
  const m = to.getMonth() - from.getMonth();
  if (m < 0 || (m === 0 && to.getDate() < from.getDate())) y -= 1;
  return y;
}

/** Accepts DB rows (date fields as YYYY-MM-DD strings). */
export function buildTodayItems(customers: CustomerRow[], now = new Date()): TodayItem[] {
  const items: TodayItem[] = [];

  for (const c of customers) {
    if (c.birthday) {
      const bd = new Date(c.birthday + "T12:00:00");
      if (sameMonthDay(bd, now)) {
        items.push({
          key: `${c.id}-birthday`,
          customerId: c.id,
          name: c.name,
          phone: c.phone,
          reason: "Aniversário hoje",
          type: "birthday",
          message: birthdayMessage(c.name),
        });
      }
    }

    if (c.car_purchase_date) {
      const purchase = new Date(c.car_purchase_date + "T12:00:00");
      if (sameMonthDay(purchase, now)) {
        const years = fullYearsSince(purchase, now);
        if (years >= 1) {
          const label = years === 1 ? "1 ano com o carro" : `${years} anos com o carro`;
          items.push({
            key: `${c.id}-purchase-${years}`,
            customerId: c.id,
            name: c.name,
            phone: c.phone,
            reason: label,
            type: "purchase_anniversary",
            message: purchaseAnniversaryMessage(c.name, years),
          });
        }
      }
    }

    if (c.follow_up_date) {
      const fu = startOfDay(new Date(c.follow_up_date + "T12:00:00"));
      const today = startOfDay(now);
      if (fu.getTime() === today.getTime()) {
        items.push({
          key: `${c.id}-followup`,
          customerId: c.id,
          name: c.name,
          phone: c.phone,
          reason: "Lembrete de retorno",
          type: "follow_up",
          message: followUpMessage(c.name),
        });
      }
    }
  }

  const order: Record<TodayActionType, number> = {
    birthday: 0,
    purchase_anniversary: 1,
    follow_up: 2,
  };
  items.sort((a, b) => order[a.type] - order[b.type] || a.name.localeCompare(b.name));

  return items;
}
