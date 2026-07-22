export interface Trip {
  id?: string;

  user_id?: string;

  title: string;

  province: string;

  start_date: string;

  end_date: string;

  budget: number;

  members: number;

  note: string;

  created_at?: string;
}