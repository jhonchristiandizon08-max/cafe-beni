import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const reservationSchema = z.object({
  branchId: z.enum(["magalang", "skytech", "angeles"]),
  guestName: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  visitDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date"),
  visitTime: z.string().regex(/^\d{2}:\d{2}$/, "Pick a time"),
  guests: z.coerce.number().int().min(1).max(30),
  specialRequests: z.string().trim().max(1000).optional().or(z.literal("")),
});

export const submitReservation = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => reservationSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("reservation_requests")
      .insert({
        branch_id: data.branchId,
        guest_name: data.guestName,
        email: data.email,
        phone: data.phone || null,
        visit_date: data.visitDate,
        visit_time: data.visitTime,
        guests: data.guests,
        special_requests: data.specialRequests || null,
      })
      .select("id")
      .single();
    if (error) throw new Error("Could not save reservation");
    return { id: row.id };
  });
