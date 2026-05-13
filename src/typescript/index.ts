// --- ESCENARIO SEGURO (TYPESCRIPT) ---

type Moneda = 'USD' | 'EUR';

interface Transaccion {
    usuario: string;
    monto: number;
    moneda: Moneda;
}

function procesarTransaccionTS(t: Transaccion): void {
    const comision = t.monto * 0.05;
    const total = t.monto + comision;

    console.log(`--- [TS] PAGO SEGURO ---`);
    console.log(`Usuario: ${t.usuario}`);
    console.log(`Total: ${total.toFixed(2)} ${t.moneda}`);
}

// --- VALIDACIÓN EN VSCODE ---

// ❌ VSCODE SUBRAYARÁ ESTO EN ROJO INMEDIATAMENTE:
// 1. 'monto' no puede ser string.
// 2. 'moneda' solo acepta 'USD' o 'EUR'.
// 3. 'usuario' es obligatorio.

/* 
const pagoInvalido = { 
    monto: "1500", 
    moneda: 'BITCOIN' 
}; 
*/

// ✅ Código que cumple el contrato:
const pagoValido: Transaccion = {
    usuario: "Rommel Pachacama",
    monto: 1500,
    moneda: 'USD'
};

procesarTransaccionTS(pagoValido);