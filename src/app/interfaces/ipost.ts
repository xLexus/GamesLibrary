export interface IPost {
  id: number;
  title: string;
  body: string;   // <-- agrega esto
  userId?: number;
}
