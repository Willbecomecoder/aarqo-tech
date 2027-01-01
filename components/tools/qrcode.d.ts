/** The parts of "qrcode" used here. The package ships without its own types. */
declare module "qrcode" {
  export type ErrorLevel = "L" | "M" | "Q" | "H";
  type Options = {
    errorCorrectionLevel?: ErrorLevel;
    margin?: number;
    width?: number;
    color?: { dark?: string; light?: string };
  };
  const QRCode: {
    create(text: string, options?: Options): { modules: { size: number; get(row: number, col: number): number } };
    toDataURL(text: string, options?: Options): Promise<string>;
  };
  export default QRCode;
}
