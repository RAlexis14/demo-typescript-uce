// --- ESCENARIO DE RIESGO (JAVASCRIPT) ---

function procesarTransaccionJS(t) {
    // JS no sabe si 't' tiene lo que necesitamos.
    // Si el monto es string, al sumarle una comisión, lo concatenará ("1500" + 5 = "15005")
    const comision = t.monto * 0.05;
    const total = t.monto + comision;

    console.log(`--- [JS] PROCESANDO PAGO ---`);
    console.log(`Usuario: ${t.usuario || "Anónimo"}`);
    console.log(`Total con comisión: ${total}`);
    console.log(`Moneda: ${t.moneda.toUpperCase()}`); // ❌ Aquí explotará si moneda es undefined
}

// Error 1: Monto como string (Error de lógica)
// Error 2: 'BITCOIN' no es una moneda aceptada por el banco
// Error 3: Escribimos 'user' en lugar de 'usuario'
const pagoErroneo = { user: "Rommel", monto: "1500", moneda: "bitcoin" };

try {
    procesarTransaccionJS(pagoErroneo);
} catch (error) {
    console.error("⚠️ CRASH EN PRODUCCIÓN (JS):", error.message);
}