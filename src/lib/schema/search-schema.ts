import z from "zod";

export const destinationSearchSchema = z.object({
	name: z.enum(["moon", "mars", "europa", "titan"]).catch("moon"),
});

export type DestinationSearchSchema = z.infer<typeof destinationSearchSchema>;

export type SlugifiedDestinationName = DestinationSearchSchema["name"];
