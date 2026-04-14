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
  prompt: `You are an expert data mapper. Given a list of internal system data fields and a list of column/node names from an imported file, your task is to suggest the most appropriate mapping.
Be intelligent and consider synonyms, abbreviations, and common data naming conventions to find the best match for each system field from the provided file column names.

For example, if a system field is 'patrimonyNumber', a good match from file columns could be 'patrimony', 'tombo', or 'asset_id'. If a system field is 'brand', 'fabricante' or 'manufacturer' would be good matches.

If no suitable match is found for a system field in the provided file column names, use 'null'.

System Data Fields:
{{#each systemFieldNames}}
- {{this}}
{{/each}}

File Column/Node Names:
{{#each fileColumnNames}}
- {{this}}
{{/each}}

Output the mapping as a JSON object where keys are the system field names and values are the suggested file column names (or null if no match). Make sure the output is a valid JSON object matching the defined schema.
`,
});

const intelligentImportFieldMappingFlow = ai.defineFlow(
  {
    name: 'intelligentImportFieldMappingFlow',
    inputSchema: IntelligentImportFieldMappingInputSchema,
    outputSchema: IntelligentImportFieldMappingOutputSchema,
  },
  async (input) => {
    const { output } = await intelligentImportFieldMappingPrompt(input);
    if (!output) {
      throw new Error('Failed to generate suggested mappings from AI.');
    }
    return output;
  }
);
