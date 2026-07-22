import { supabase } from "@/lib/supabaseClient";
import { Trip } from "@/types/trip";

export async function createTrip(trip: Trip) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not logged in");
  }

  const { data, error } = await supabase
    .from("trips")
    .insert([
      {
        ...trip,
        user_id: user.id,
      },
    ])
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function getTrips() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [] as Trip[];

  const { data, error } = await supabase
    .from("trips")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", {
      ascending: false,
    });

  if (error) throw error;

  return (data ?? []) as Trip[];
}

export async function deleteTrip(id: string) {
  const { error } = await supabase
    .from("trips")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

export async function updateTrip(
  id: string,
  trip: Partial<Trip>
) {
  const { error } = await supabase
    .from("trips")
    .update(trip)
    .eq("id", id);

  if (error) throw error;
}

export async function getTripById(id: string) {
  const { data, error } = await supabase
    .from("trips")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data as Trip;
}