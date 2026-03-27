/** Row shape from Supabase (snake_case). */
export type CustomerRow = {
  id: string;
  user_id: string;
  name: string;
  phone: string;
  birthday: string | null;
  car_purchase_date: string | null;
  notes: string | null;
  follow_up_date: string | null;
  created_at: string;
};

export type VehicleRow = {
  id: string;
  user_id: string;
  model: string;
  year: number;
  price: number;
  created_at: string;
};
