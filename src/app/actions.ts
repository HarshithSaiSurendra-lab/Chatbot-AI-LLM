"use server";

export async function submitWaitlist(data: { email: string; company?: string; role?: string }) {
  // Placeholder - would POST to backend API
  console.log("Waitlist submission:", data);

  // Simulate processing
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return { success: true };
}
