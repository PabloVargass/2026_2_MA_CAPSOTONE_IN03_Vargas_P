import { IsIn } from 'class-validator';

// Montos fijos de la recarga simulada: evita montos arbitrarios desde el cliente.
export const MONTOS_RECARGA = [10000, 20000, 50000] as const;

export class RecargarDto {
  @IsIn(MONTOS_RECARGA, {
    message: 'Elige recargar $10.000, $20.000 o $50.000.',
  })
  monto!: (typeof MONTOS_RECARGA)[number];
}
