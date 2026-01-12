export const useRandomPassage = (passages: any[]): string => {
   // Implementación para obtener un pasaje aleatorio
   const randomIndex = Math.floor(Math.random() * passages.length);
   return passages[randomIndex].text;
}