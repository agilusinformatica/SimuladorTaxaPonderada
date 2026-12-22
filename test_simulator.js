const { simulate, getRefinOptions, findIdealRefinRate, simulateAll } = require('./simulator.js');

// Test Case 1: SEPLAG MG (v9 baseline, verified on v11)
const inputs1 = {
    convenio: "SEPLAG MG",
    produto: "Refin da Port",
    comSeguro: "Não",
    dataContrato: "2026-06-22",
    primeiroVencimento: "2026-08-07",
    prazoRefin: 120,
    taxaRefin: 0.0225,
    pmtRefin: 3000,
    contracts: [
        { saldo: 80000.0, prazo: 50, pmt: 3000.0 },
        { saldo: 0.0182, prazo: 97939.92245159789, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 }
    ]
};

console.log("RUNNING TEST CASE 1: SEPLAG MG");
const results1 = simulate(inputs1);
console.log(`Taxa Ponderada:    ${(results1.taxaPonderada * 100).toFixed(2)}% (${results1.taxaPonderada})`);
console.log(`Troco Final:       R$ ${results1.troco.toFixed(2)}`);
console.log(`Parecer:           ${results1.parecer}`);
console.log(`Comissão Tabela:   ${results1.comissaoTableText || "Nenhuma"}`);
console.log(`Taxa Ponderada matches: ${Math.abs(results1.taxaPonderada - 0.0245) < 1e-5 ? "YES" : "NO"}`);
console.log(`Troco matches:          ${Math.abs(results1.troco - 33053.48) < 1e-1 ? "YES" : "NO"}`);
console.log(`Parecer matches:        ${results1.parecer === "Favorável" ? "YES" : "NO"}`);

// Test Case 2: Siape (v11 default baseline)
const inputs2 = {
    convenio: "Siape",
    produto: "Refin da Port",
    comSeguro: "Não",
    dataContrato: "2026-07-09",
    primeiroVencimento: "2026-08-07",
    prazoRefin: 120,
    taxaRefin: 0.028,
    pmtRefin: 3000,
    contracts: [
        { saldo: 90000.0, prazo: 50, pmt: 3000.0 },
        { saldo: 0.0182, prazo: 97939.92245159789, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 }
    ]
};

console.log("\nRUNNING TEST CASE 2: Siape (v11 Default)");
const results2 = simulate(inputs2);
console.log(`Taxa Ponderada:    ${(results2.taxaPonderada * 100).toFixed(2)}% (${results2.taxaPonderada})`);
console.log(`Troco Final:       R$ ${results2.troco.toFixed(2)}`);
console.log(`Parecer:           ${results2.parecer}`);
console.log(`Comissão Tabela:   ${results2.comissaoTableText || "Nenhuma"}`);
console.log(`Taxa Ponderada matches: ${Math.abs(results2.taxaPonderada - 0.025202) < 1e-5 ? "YES" : "NO"}`);
console.log(`Troco matches:          ${Math.abs(results2.troco - 22302.79) < 1e-1 ? "YES" : "NO"}`);
console.log(`Parecer matches:        ${results2.parecer === "Não Favorável" ? "YES" : "NO"}`);

// Test Case 3: Siape (v12 default baseline)
const inputs3 = {
    convenio: "Siape",
    produto: "Refin da Port",
    comSeguro: "Não",
    dataContrato: "2026-07-22",
    primeiroVencimento: "2026-08-07",
    prazoRefin: 120,
    taxaRefin: 0.028,
    pmtRefin: 3000,
    contracts: [
        { saldo: 90000.0, prazo: 50, pmt: 3000.0 },
        { saldo: 0.0182, prazo: 97939.92245159789, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 }
    ]
};

console.log("\nRUNNING TEST CASE 3: Siape (v12 Default)");
const results3 = simulate(inputs3);
console.log(`Taxa Ponderada:    ${(results3.taxaPonderada * 100).toFixed(2)}% (${results3.taxaPonderada})`);
console.log(`Troco Final:       R$ ${results3.troco.toFixed(2)}`);
console.log(`Parecer:           ${results3.parecer}`);
console.log(`Comissão Tabela:   ${results3.comissaoTableText || "Nenhuma"}`);
console.log(`Taxa Ponderada matches: ${Math.abs(results3.taxaPonderada - 0.0255) < 1e-4 ? "YES" : "NO"}`);
console.log(`Troco matches:          ${Math.abs(results3.troco - 22578.33) < 1e-1 ? "YES" : "NO"}`);
console.log(`Parecer matches:        ${results3.parecer === "Não Favorável" ? "YES" : "NO"}`);

// Test Case 4: Siape (v13 default baseline)
const inputs4 = {
    convenio: "Siape",
    produto: "Refin da Port",
    comSeguro: "Não",
    dataContrato: "2026-07-24",
    primeiroVencimento: "2026-08-07",
    prazoRefin: 120,
    taxaRefin: 0.0160,
    pmtRefin: 3000,
    contracts: [
        { saldo: 100000.0, prazo: 50, pmt: 3000.0 },
        { saldo: 0.0182, prazo: 97939.92245159789, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 }
    ]
};

console.log("\nRUNNING TEST CASE 4: Siape (v13 Default with v16b 1.80% floor)");
const results4 = simulate(inputs4);
console.log(`Taxa Ponderada:    ${(results4.taxaPonderada * 100).toFixed(2)}% (${results4.taxaPonderada})`);
console.log(`Troco Final:       R$ ${results4.troco.toFixed(2)}`);
console.log(`Parecer:           ${results4.parecer}`);
console.log(`Comissão Tabela:   ${results4.comissaoTableText || "Nenhuma"}`);
console.log(`Taxa Ponderada matches: ${Math.abs(results4.taxaPonderada - 0.0165) < 1e-4 ? "YES" : "NO"}`);
console.log(`Troco matches:          ${Math.abs(results4.troco - 55492.04) < 1e-1 ? "YES" : "NO"}`);
console.log(`Parecer matches:        ${results4.parecer === "Não Favorável" ? "YES" : "NO"}`);

// Test Case 5: INSS (v13 Botão Baseline - Tabela Refin 7 / 1.80% -> 1.78% pond < 1.79% min in v16b)
const inputs5 = {
    convenio: "INSS",
    produto: "Refin da Port",
    comSeguro: "Não",
    dataContrato: "2026-07-26",
    primeiroVencimento: "2026-08-07",
    prazoRefin: 120,
    taxaRefin: "Tabela Refin 7",
    pmtRefin: 3000,
    contracts: [
        { saldo: 100000.0, prazo: 50, pmt: 3000.0 },
        { saldo: 0.0182, prazo: 97939.92245159789, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 }
    ]
};

console.log("\nRUNNING TEST CASE 5: INSS (v13 Botão Baseline in v16b)");
const results5 = simulate(inputs5);
console.log(`Refin Label:       ${results5.refinTableLabel}`);
console.log(`Taxa Ponderada:    ${(results5.taxaPonderada * 100).toFixed(2)}% (${results5.taxaPonderada})`);
console.log(`Troco Final:       R$ ${results5.troco.toFixed(2)}`);
console.log(`Parecer:           ${results5.parecer}`);
console.log(`Comissão Tabela:   ${results5.comissaoTableText || "Nenhuma"}`);
console.log(`Label matches:          ${results5.refinTableLabel === "Tabela Refin 7" ? "YES" : "NO"}`);
console.log(`Taxa Ponderada matches: ${Math.abs(results5.taxaPonderada - 0.0178) < 1e-4 ? "YES" : "NO"}`);
console.log(`Troco matches:          ${Math.abs(results5.troco - 47637.72) < 1e-1 ? "YES" : "NO"}`);
console.log(`Parecer matches:        ${results5.parecer === "Não Favorável" ? "YES" : "NO"}`);

console.log("\nRUNNING TEST CASE 6: EncontrarTaxaIdeal Solver Macro (Maior Comissão + Menor Taxa)");
const idealResult = findIdealRefinRate(inputs5);
console.log(`Ideal Table Found: ${idealResult.label} (Rate: ${(idealResult.rate * 100).toFixed(2)}%)`);
console.log(`Comissão Ideal:    ${idealResult.simulation.comissaoTableText}`);
console.log(`Parecer Ideal:     ${idealResult.simulation.parecer}`);
console.log(`Solver Success:    ${idealResult.simulation.parecer === "Favorável" ? "YES" : "NO"}`);

// Test Case 7: Pref. Guarulhos (v16 default baseline)
const inputs7 = {
    convenio: "Pref. Guarulhos",
    produto: "Refin da Port",
    comSeguro: "Não",
    dataContrato: "2026-10-06",
    primeiroVencimento: "2026-12-07",
    prazoRefin: 120,
    taxaRefin: "Tabela Refin 15",
    pmtRefin: 3000,
    contracts: [
        { saldo: 100000.0, prazo: 50, pmt: 3000.0 },
        { saldo: 0.0182, prazo: 97939.92245159789, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 },
        { saldo: 0.0, prazo: 0, pmt: 0.0 }
    ]
};

console.log("\nRUNNING TEST CASE 7: Pref. Guarulhos (v16 Default in v16c)");
const results7 = simulate(inputs7);
console.log(`Taxa Ponderada:    ${(results7.taxaPonderada * 100).toFixed(2)}% (${results7.taxaPonderada})`);
console.log(`Troco Final:       R$ ${results7.troco.toFixed(2)}`);
console.log(`Parecer:           ${results7.parecer}`);
console.log(`Comissão Tabela:   ${results7.comissaoTableText || "Nenhuma"}`);
console.log(`Taxa Ponderada matches: ${Math.abs(results7.taxaPonderada - 0.0196) < 1e-4 ? "YES" : "NO"}`);
console.log(`Troco matches:          ${Math.abs(results7.troco - 33929.52) < 1e-1 ? "YES" : "NO"}`);
console.log(`Parecer matches:        ${results7.parecer === "Não Favorável" ? "YES" : "NO"}`);
console.log(`Comissão matches:       ${results7.comissaoTableText === "" ? "YES" : "NO"}`);

console.log("\nRUNNING TEST CASE 8: simulateAll (All options sorted by Commission desc, Refin Rate asc)");
const allSimulations = simulateAll(inputs5);
console.log(`Total Simulations Count: ${allSimulations.length}`);
console.log("First 3 simulations:");
allSimulations.slice(0, 3).forEach((item, idx) => {
    console.log(`  [${idx + 1}] Label: ${item.label} | Rate: ${(item.rate * 100).toFixed(2)}% | Comissão: ${item.simulation.comissaoTableText || "Sem comissão"} | Parecer: ${item.simulation.parecer}`);
});

let isSortedCorrectly = true;
function getTier(sim) {
    if (!sim || sim.parecer !== "Favorável" || !sim.comissaoTableText) return 0;
    const match = sim.comissaoTableText.match(/Tabela (\d+)/i);
    return match ? parseInt(match[1], 10) : 0;
}

for (let i = 0; i < allSimulations.length - 1; i++) {
    const curr = allSimulations[i];
    const next = allSimulations[i + 1];
    const tierCurr = getTier(curr.simulation);
    const tierNext = getTier(next.simulation);

    if (tierCurr < tierNext) {
        isSortedCorrectly = false;
        console.error(`Sort failed at index ${i}: tier ${tierCurr} < tier ${tierNext}`);
    } else if (tierCurr === tierNext && curr.rate > next.rate) {
        isSortedCorrectly = false;
        console.error(`Sort failed at index ${i}: rate ${curr.rate} > rate ${next.rate}`);
    }
}
console.log(`Sort verified: ${isSortedCorrectly ? "YES" : "NO"}`);

console.log("\nRUNNING TEST CASE 9: dataNascimento Age Limit Rule");
const baseInputAge = {
    convenio: "INSS",
    produto: "Refin da Port",
    dataContrato: "2026-07-01",
    primeiroVencimento: "2026-08-15",
    prazoRefin: 120,
    taxaRefin: 0.0180,
    pmtRefin: 3000,
    contracts: [{ saldo: 100000.0, prazo: 50, pmt: 3000.0 }],
    dataNascimento: "1955-08-01"
};

const resSemSeguro = simulate({ ...baseInputAge, comSeguro: "Não" });
const resComSeguro = simulate({ ...baseInputAge, comSeguro: "Sim" });
const resMuitoIdoso = simulate({ ...baseInputAge, dataNascimento: "1940-01-01" });
const res50Anos = simulate({ ...baseInputAge, dataNascimento: "1976-07-01", prazoRefin: 60 });

console.log(`Prazo Sem Seguro (Max 75a 11m 30d): ${resSemSeguro.prazoRefin} meses (Esperado: 60 meses)`);
console.log(`Prazo Com Seguro (Max 79a 11m 30d): ${resComSeguro.prazoRefin} meses (Esperado: 108 meses)`);
console.log(`Prazo 50 Anos (Solicitado 60m):     ${res50Anos.prazoRefin} meses (Idade final: 55 anos)`);
console.log(`Prazo Muito Idoso:                 ${resMuitoIdoso.prazoRefin} meses | Parecer: ${resMuitoIdoso.parecer}`);

console.log(`Sem Seguro Prazo Reduced: ${resSemSeguro.prazoRefin < 120 ? "YES" : "NO"}`);
console.log("\nRUNNING TEST CASE 10: Siape & INSS Rate Subtraction Rule (v16b INSS max 2.20%)");
const siapeOptsSim = getRefinOptions("Siape", "Sim");
const siapeOptsNao = getRefinOptions("Siape", "Não");
const inssOptsSim = getRefinOptions("INSS", "Sim");
const inssOptsNao = getRefinOptions("INSS", "Não");

console.log(`Siape (Sim) First Rate: ${siapeOptsSim[0].rate} | Siape (Não) First Rate: ${siapeOptsNao[0].rate}`);
console.log(`INSS (Não) First Rate:  ${inssOptsNao[0].rate} | INSS (Sim) First Rate:  ${inssOptsSim[0].rate}`);
console.log(`Siape No Subtraction:   ${siapeOptsSim[0].rate === 0.0300 && siapeOptsNao[0].rate === 0.0300 ? "YES" : "NO"}`);
console.log(`INSS Has Subtraction:   ${inssOptsNao[0].rate === 0.0220 && inssOptsSim[0].rate === 0.0217 ? "YES" : "NO"}`);

console.log("\nRUNNING TEST CASE 11: Novos Convênios v16/v16c (Pref. Salvador & IPREM)");
const resSalvador = simulate({
    convenio: "Pref. Salvador",
    produto: "Refin da Port",
    comSeguro: "Não",
    dataContrato: "2026-10-06",
    primeiroVencimento: "2026-11-20",
    prazoRefin: 120,
    taxaRefin: 0.0235,
    pmtRefin: 3000,
    contracts: [{ saldo: 100000, prazo: 50, pmt: 3000 }]
});
const resIprem = simulate({
    convenio: "IPREM",
    produto: "Refin da Port",
    comSeguro: "Não",
    dataContrato: "2026-10-06",
    primeiroVencimento: "2026-11-20",
    prazoRefin: 120,
    taxaRefin: 0.0220,
    pmtRefin: 3000,
    contracts: [{ saldo: 100000, prazo: 50, pmt: 3000 }]
});
console.log(`Pref. Salvador Parecer: ${resSalvador.parecer} | Comissão: ${resSalvador.comissaoTableText}`);
console.log(`IPREM Parecer:          ${resIprem.parecer} | Comissão: ${resIprem.comissaoTableText}`);
console.log(`Novos Convênios Sucesso: ${resSalvador.parecer === "Favorável" && resIprem.parecer === "Favorável" ? "YES" : "NO"}`);

console.log("\nRUNNING TEST CASE 12: Atualizações v16b (INSS c/ Seguro, Aeronáutica, Exército, Estado MS, Pref. Goiânia, Pref. SP, SPPrev)");
const resInssComSeg = simulate({
    ...inputs5,
    comSeguro: "Sim",
    taxaRefin: "Tabela Refin 8"
});
console.log(`INSS Com Seguro Parecer: ${resInssComSeg.parecer} | Comissão: "${resInssComSeg.comissaoTableText}" (Esperado vazio)`);
console.log(`INSS Com Seguro Sem Comissão: ${resInssComSeg.parecer === "Favorável" && resInssComSeg.comissaoTableText === "" ? "YES" : "NO"}`);

const resAero = simulate({
    convenio: "Aeronáutica",
    produto: "Refin da Port",
    comSeguro: "Não",
    dataContrato: "2026-10-06",
    primeiroVencimento: "2026-11-20",
    prazoRefin: 120,
    taxaRefin: 0.0250,
    pmtRefin: 3000,
    contracts: [{ saldo: 100000, prazo: 50, pmt: 3000 }]
});
console.log(`Aeronáutica (Max Tabela 2): ${resAero.parecer} | Comissão: ${resAero.comissaoTableText}`);
console.log(`Aeronáutica Tabela 2 Match: ${resAero.comissaoTableText === "Tabela 2 de comissionamento" ? "YES" : "NO"}`);

console.log("\nRUNNING TEST CASE 13: Atualizações v16c (Estado SC, Estado MG, Pref. Goiânia, Pref. Guarulhos, Tribunais Federais)");
const resEstadoSC = simulate({
    convenio: "Estado SC",
    produto: "Refin da Port",
    comSeguro: "Não",
    dataContrato: "2026-10-06",
    primeiroVencimento: "2026-11-20",
    prazoRefin: 120,
    taxaRefin: 0.0250,
    pmtRefin: 3000,
    contracts: [{ saldo: 100000, prazo: 50, pmt: 3000 }]
});
console.log(`Estado SC (Max Tabela 2 em v16c): ${resEstadoSC.parecer} | Comissão: ${resEstadoSC.comissaoTableText}`);
console.log(`Estado SC Tabela 2 Match: ${resEstadoSC.parecer === "Favorável" && resEstadoSC.comissaoTableText === "Tabela 2 de comissionamento" ? "YES" : "NO"}`);

const resGuarulhosV16c = simulate({
    ...inputs7,
    taxaRefin: "Tabela Refin 21" // 2.50% -> Taxa Ponderada 2.09%
});
console.log(`Pref. Guarulhos (v16c min 2.09%): Taxa Ponderada ${(resGuarulhosV16c.taxaPonderada * 100).toFixed(2)}% | Parecer: ${resGuarulhosV16c.parecer} | Comissão: ${resGuarulhosV16c.comissaoTableText}`);
console.log(`Pref. Guarulhos v16c Match: ${resGuarulhosV16c.parecer === "Favorável" && resGuarulhosV16c.comissaoTableText === "Tabela 2 de comissionamento" ? "YES" : "NO"}`);

console.log("\nRUNNING TEST CASE 14: Faixa de Comissão Intermediária (Arredondamento para Faixa de Baixo)");
const resInssIntermediario = simulate({
    ...inputs5,
    comSeguro: "Não",
    taxaRefin: "Tabela Refin 8" // 1.85% -> Taxa Ponderada 1.81% (entre Tabela 2 [1.80%] e Tabela 3 [1.82%])
});
console.log(`INSS Taxa Ponderada: ${(resInssIntermediario.taxaPonderada * 100).toFixed(2)}% | Comissão: ${resInssIntermediario.comissaoTableText} (Esperado: Tabela 2 de comissionamento)`);
console.log(`Faixa de Baixo Match: ${resInssIntermediario.comissaoTableText === "Tabela 2 de comissionamento" && resInssIntermediario.comissaoRate === 0.01 ? "YES" : "NO"}`);

console.log("\nRUNNING TEST CASE 15: Nova Regra INSS (Idade Mín 21a, Máx 79a 11m, Prazo Máx 108m)");
const baseInssRegra = {
    convenio: "INSS",
    produto: "Refin da Port",
    comSeguro: "Não",
    dataContrato: "2026-07-01",
    primeiroVencimento: "2026-08-15",
    prazoRefin: 120,
    taxaRefin: 0.0185,
    pmtRefin: 3000,
    contracts: [{ saldo: 100000.0, prazo: 50, pmt: 3000.0 }]
};

const resInssPrazoMax = simulate({ ...baseInssRegra, dataNascimento: "1980-01-01" });
const resInssIdadeMax79a11m = simulate({ ...baseInssRegra, dataNascimento: "1955-08-01" }); // 70a 11m -> max 108m
const resInssIdade75a = simulate({ ...baseInssRegra, dataNascimento: "1951-07-01" }); // 75a 0m -> max 59m
const resInssIdade80a = simulate({ ...baseInssRegra, dataNascimento: "1946-07-01" }); // 80a 0m -> prazo <= 0
const resInssMenor21 = simulate({ ...baseInssRegra, dataNascimento: "2005-07-02" }); // 20a 11m 29d (1 dia antes dos 21)
const resInssExato21 = simulate({ ...baseInssRegra, dataNascimento: "2005-07-01" }); // 21a exatos

console.log(`INSS Prazo Cap 120->108:     ${resInssPrazoMax.prazoRefin}m (Esperado: 108) -> ${resInssPrazoMax.prazoRefin === 108 ? "YES" : "NO"}`);
console.log(`INSS 70a 11m (Max 79a 11m):  ${resInssIdadeMax79a11m.prazoRefin}m (Esperado: 108) -> ${resInssIdadeMax79a11m.prazoRefin === 108 ? "YES" : "NO"}`);
console.log(`INSS 75a 0m (Max 79a 11m):   ${resInssIdade75a.prazoRefin}m (Esperado: 59)  -> ${resInssIdade75a.prazoRefin === 59 ? "YES" : "NO"}`);
console.log(`INSS 80a (Excedida):         ${resInssIdade80a.parecer} -> ${resInssIdade80a.parecer === "Não Favorável - Idade máxima excedida" ? "YES" : "NO"}`);
console.log(`INSS Menor de 21a:           ${resInssMenor21.parecer} -> ${resInssMenor21.parecer === "Não Favorável - Idade mínima não atingida" ? "YES" : "NO"}`);
console.log(`INSS Exato 21a:              ${resInssExato21.parecer} | Prazo: ${resInssExato21.prazoRefin}m -> ${resInssExato21.parecer === "Favorável" && resInssExato21.prazoRefin === 108 ? "YES" : "NO"}`);

console.log("\nRUNNING TEST CASE 16: Bloqueio Temporário Pref. Guarulhos (Nome e Código 45415)");
const resGuarulhosNome = simulate({ ...inputs7, taxaRefin: "Tabela Refin 21" });
const resGuarulhosCodigoNum = simulate({ ...inputs7, convenio: 45415, taxaRefin: "Tabela Refin 21" });
const resGuarulhosCodigoStr = simulate({ ...inputs7, convenio: "45415", taxaRefin: "Tabela Refin 21" });
const resGuarulhosConvenioId = simulate({ ...inputs7, convenio: "Outro", convenioId: 45415, taxaRefin: "Tabela Refin 21" });
const resGuarulhosIdeal = findIdealRefinRate(inputs7);

console.log(`Pref. Guarulhos (Nome):       ${resGuarulhosNome.parecer} | Comissão: "${resGuarulhosNome.comissaoTableText}" -> ${resGuarulhosNome.parecer === "Não Favorável - Convênio temporariamente suspenso" && resGuarulhosNome.comissaoRate === 0 ? "YES" : "NO"}`);
console.log(`Pref. Guarulhos (45415 num):  ${resGuarulhosCodigoNum.parecer} -> ${resGuarulhosCodigoNum.parecer === "Não Favorável - Convênio temporariamente suspenso" ? "YES" : "NO"}`);
console.log(`Pref. Guarulhos (45415 str):  ${resGuarulhosCodigoStr.parecer} -> ${resGuarulhosCodigoStr.parecer === "Não Favorável - Convênio temporariamente suspenso" ? "YES" : "NO"}`);
console.log(`Pref. Guarulhos (convenioId): ${resGuarulhosConvenioId.parecer} -> ${resGuarulhosConvenioId.parecer === "Não Favorável - Convênio temporariamente suspenso" ? "YES" : "NO"}`);
console.log(`Pref. Guarulhos Ideal (null): ${resGuarulhosIdeal === null ? "YES" : "NO"}`);









