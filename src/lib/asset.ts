// Chemin vers un fichier de public/, compatible avec un site hébergé dans un sous-dossier.
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
