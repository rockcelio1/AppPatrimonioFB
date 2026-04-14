'use server';
/**
 * @fileOverview A Genkit flow for extracting key asset information from a PDF document.
 *
 * - pdfAssetDataExtractor - A function that handles the extraction of asset data from a PDF.
 * - PdfAssetDataExtractorInput - The input type for the pdfAssetDataExtractor function.
 * - PdfAssetDataExtractorOutput - The return type for the pdfAssetDataExtractor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PdfAssetDataExtractorInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      "The content of the PDF document as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:application/pdf;base64,<encoded_data>'."
    ),
});
export type PdfAssetDataExtractorInput = z.infer<typeof PdfAssetDataExtractorInputSchema>;

const PdfAssetDataExtractorOutputSchema = z.object({
  patrimonyNumber: z.string().nullable().describe('The patrimony number of the asset.'),
  category: z.string().nullable().describe('The category of the asset (e.g., Laptop, Monitor, Printer).'),
  brand: z.string().nullable().describe('The brand of the asset.'),
  model: z.string().nullable().describe('The model of the asset.'),
  serialNumber: z.string().nullable().describe('The serial number of the asset.'),
  serviceTag: z.string().nullable().describe('The service tag of the asset.'),
  purchaseDate: z.string().nullable().describe('The purchase date of the asset in YYYY-MM-DD format.'),
  purchaseValue: z.number().nullable().describe('The purchase value of the asset.'),
  warrantyEndDate: z.string().nullable().describe('The warranty end date of the asset in YYYY-MM-DD format.'),
  supplier: z.string().nullable().describe('The supplier of the asset.'),
  invoiceNumber: z.string().nullable().describe('The invoice number related to the asset purchase.'),
  notes: z.string().nullable().describe('Any additional relevant notes or observations found in the document.'),
  extractedText: z.string().nullable().describe('The raw text content extracted from the PDF for human review.'),
});
export type PdfAssetDataExtractorOutput = z.infer<typeof PdfAssetDataExtractorOutputSchema>;

export async function pdfAssetDataExtractor(
  input: PdfAssetDataExtractorInput
): Promise<PdfAssetDataExtractorOutput> {
  return pdfAssetDataExtractorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pdfAssetDataExtractorPrompt',
  input: { schema: PdfAssetDataExtractorInputSchema },
  output: { schema: PdfAssetDataExtractorOutputSchema },
  model: 'googleai/gemini-1.5-flash', // Using a multimodal model for PDF processing
  prompt: `You are an intelligent assistant specialized in extracting structured asset information from PDF documents.
Your task is to parse the provided PDF document and extract specific details related to an asset.
Focus on identifying the following fields: patrimony number, category, brand, model, serial number, service tag, purchase date, purchase value, warranty end date, supplier, invoice number, and any relevant notes.
If a field is not found or cannot be confidently identified, set its value to null.
For dates, always output in YYYY-MM-DD format. For purchase value, output as a number.

After extracting the structured data, also include the full raw text content of the PDF in the 'extractedText' field for human review. The model should automatically parse the text from the provided PDF document to fill this field.

PDF Document: {{media url=pdfDataUri}}

Please provide the output in a JSON format matching the defined schema.`,
});

const pdfAssetDataExtractorFlow = ai.defineFlow(
  {
    name: 'pdfAssetDataExtractorFlow',
    inputSchema: PdfAssetDataExtractorInputSchema,
    outputSchema: PdfAssetDataExtractorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to extract asset data from PDF.');
    }
    return output;
  }
);
