'use server';
/**
 * @fileOverview This file implements a Genkit flow for intelligently suggesting mappings
 * between imported file column/node names and internal system data fields.
 *
 * - intelligentImportFieldMapping - A function that handles the intelligent field mapping process.
 * - IntelligentImportFieldMappingInput - The input type for the intelligentImportFieldMapping function.
 * - IntelligentImportFieldMappingOutput - The return type for the intelligentImportFieldMapping function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IntelligentImportFieldMappingInputSchema = z.object({
  fileColumnNames: z
    .array(z.string())
    .describe('An array of column/node names extracted from the imported file.'),
  systemFieldNames: z
    .array(z.string())
    .describe('An array of internal system data field names.'),
});
export type IntelligentImportFieldMappingInput = z.infer<
  typeof IntelligentImportFieldMappingInputSchema
>;

const IntelligentImportFieldMappingOutputSchema = z.object({
  suggestedMappings: z
    .record(z.string(), z.string().nullable())
    .describe(
      'A map where keys are system field names and values are the suggested corresponding file column names, or null if no good match is found.'
    ),
});
export type IntelligentImportFieldMappingOutput = z.infer<
  typeof IntelligentImportFieldMappingOutputSchema
>;

export async function intelligentImportFieldMapping(
  input: IntelligentImportFieldMappingInput
): Promise<IntelligentImportFieldMappingOutput> {
  return intelligentImportFieldMappingFlow(input);
}

const intelligentImportFieldMappingPrompt = ai.definePrompt({
  name: 'intelligentImportFieldMappingPrompt',
  input: { schema: IntelligentImportFieldMappingInputSchema },
  output: { schema: IntelligentImportFieldMappingOutputSchema },
  prompt: `You are an expert data mapper. Given a list of internal system data fields and a list of column names from an imported file, suggest the most appropriate mapping.

CRITICAL RULES:
1. Return ONLY a JSON object matching the requested schema.
2. The "suggestedMappings" object MUST contain EVERY key from "System Data Fields".
3. For each system field, find the best match in "File Column Names" (considering synonyms, typos, or translations).
4. If no reasonable match exists for a field, use null as the value.

System Data Fields:
{{#each systemFieldNames}}
- {{this}}
{{/each}}

File Column Names:
{{#each fileColumnNames}}
- {{this}}
{{/each}}
`,
});

const intelligentImportFieldMappingFlow = ai.defineFlow(
  {
    name: 'intelligentImportFieldMappingFlow',
    inputSchema: IntelligentImportFieldMappingInputSchema,
    outputSchema: IntelligentImportFieldMappingOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await intelligentImportFieldMappingPrompt(input);
      if (!output || !output.suggestedMappings) {
        // Fallback: Return empty mappings if AI fails to format correctly
        const fallback: Record<string, string | null> = {};
        input.systemFieldNames.forEach(field => fallback[field] = null);
        return { suggestedMappings: fallback };
      }
      return output;
    } catch (error) {
      console.error("AI Mapping Flow Error:", error);
      const fallback: Record<string, string | null> = {};
      input.systemFieldNames.forEach(field => fallback[field] = null);
      return { suggestedMappings: fallback };
    }
  }
);
