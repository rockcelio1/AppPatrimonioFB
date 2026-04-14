
'use client';

/**
 * @fileOverview Hooks do lado do cliente para Firestore.
 * Exportados separadamente para não contaminar o servidor com código React.
 */

export { useCollection } from './firestore/use-collection';
export { useDoc } from './firestore/use-doc';
