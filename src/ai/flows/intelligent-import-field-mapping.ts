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

Be intelligent and consider synonyms, abbreviations, and common data naming conventions (e.g., 'patrimony' -> 'patrimonyNumber', 'n_serie' -> 'serialNumber').

System Data Fields:
{{#each systemFieldNames}}
- {{this}}
{{/each}}

File Column/Node Names:
{{#each fileColumnNames}}
- {{this}}
{{/each}}

Output your response as a JSON object with a single key "suggestedMappings". 
The value of "suggestedMappings" must be an object where:
- Keys are the System Data Fields.
- Values are the most appropriate File Column/Node Names (or null if no match is found).

Example output format:
{
  "suggestedMappings": {
    "field1": "columnA",
    "field2": null
  }
}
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
    if (!output || !output.suggestedMappings) {
      throw new Error('Failed to generate suggested mappings from AI.');
    }
    return output;
  }
);
