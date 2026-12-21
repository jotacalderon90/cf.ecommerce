import { z } from 'zod';

export default {
  category: z.object({
    category_name: z.string().trim(),
  }),
  document: z.object({
    document_url: z.string().trim(),
  }),
};
