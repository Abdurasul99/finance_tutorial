// Vercel entry for the AI whiteboard: the same handler as netlify/functions/board.mjs.
// Environment variables are described at the top of that file.
import board from '../netlify/functions/board.mjs';

export const POST = request => board(request);
export const OPTIONS = request => board(request);
