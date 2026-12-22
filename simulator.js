// simulator.js
// Core calculation module for "Simulador Taxa Ponderada"

const copyArray = function (array) {
    let copy = []
    if (array) {
        array.forEach(e => {
            let objTarget = Object.assign({}, e)
            for (let property in objTarget) {
                if (Array.isArray(objTarget[property])) {
                    objTarget[property] = copyArray(objTarget[property])
                }
                else if (objTarget[property] instanceof Date) {
                    objTarget[property] = objTarget[property]
                }
                else if (objTarget[property] && typeof objTarget[property] === 'object') {
                    objTarget[property] = copyObject(objTarget[property])
                }
            }
            copy.push(objTarget)
        })
    }
    return copy
}

const copyObject = function (original) {
    let copy = Object.assign({}, original)
    for (let property in copy) {
        if (Array.isArray(copy[property])) {
            copy[property] = copyArray(copy[property])
        }
        else if (copy[property] instanceof Date) {
            copy[property] = original[property]
        }
        else if (copy[property] && typeof copy[property] === 'object') {
            copy[property] = copyObject(copy[property])
        }
    }
    return copy
}

const CONVENIO_DE_X_PARA = {
    "Bombeiros MG": "Estado MG",
    "Def. Pública MG": "Estado MG",
    "Estado BA": "Estado BA",
    "Estado MS": "Estado MS",
    "Estado SC": "Estado SC",
    "Grupo I Governos": "Grupo I Governos",
    "Grupo II Prefeituras": "Grupo II Prefeituras",
    "INSS": "INSS",
    "IPSEMG": "Estado MG",
    "IPSM": "Estado MG",
    "Pref. Contagem": "Pref. Contagem",
    "Pref. Goiânia": "Pref. Goiânia",
    "Pref. SP": "Pref. SP",
    "SEPLAG MG": "Estado MG",
    "Tribunais Estaduais": "Tribunais Estaduais",
    "SPPrev": "SPPrev",
    "PMMG": "PMMG",
    "Siape": "Siape",
    "Aeronáutica": "Aeronáutica",
    "Marinha": "Marinha",
    "Exército": "Exército",
    "Tribunais Federais": "Tribunais Federais",
    "IPREM": "IPREM",
    "Pref. Salvador": "Pref. Salvador",
    "Pref. Guarulhos": "Pref. Guarulhos"
};

let APOIO_RATES = {
    "Bombeiros MG": {
        "min": 0.0206,
        "max": 0.05
    },
    "Def. Pública MG": {
        "min": 0.0206,
        "max": 0.05
    },
    "Estado BA": {
        "min": 0.0192,
        "max": 0.05
    },
    "Estado MS": {
        "min": 0.0189,
        "max": 0.05
    },
    "Estado SC": {
        "min": 0.0208,
        "max": 0.05
    },
    "Grupo I Governos": {
        "min": 0.0219,
        "max": 0.05
    },
    "Grupo II Prefeituras": {
        "min": 0.022,
        "max": 0.05
    },
    "INSS": {
        "min": 0.0169,
        "max": 0.0185
    },
    "IPSEMG": {
        "min": 0.0206,
        "max": 0.05
    },
    "IPSM": {
        "min": 0.0206,
        "max": 0.05
    },
    "Pref. Contagem": {
        "min": 0.0185,
        "max": 0.05
    },
    "Pref. Goiânia": {
        "min": 0.0202,
        "max": 0.05
    },
    "Pref. SP": {
        "min": 0.0184,
        "max": 0.05
    },
    "SEPLAG MG": {
        "min": 0.0206,
        "max": 0.05
    },
    "Tribunais Estaduais": {
        "min": 0.0201,
        "max": 0.05
    },
    "SPPrev": {
        "min": 0.0184,
        "max": 0.05
    },
    "PMMG": {
        "min": 0.0202,
        "max": 0.05
    },
    "Siape": {
        "min": 0.0173,
        "max": 0.018
    },
    "Aeronáutica": {
        "min": 0.0203,
        "max": 0.05
    },
    "Marinha": {
        "min": 0.0189,
        "max": 0.0204
    },
    "Exército": {
        "min": 0.0179,
        "max": 0.0204
    },
    "Tribunais Federais": {
        "min": 0.0209,
        "max": 0.05
    },
    "IPREM": {
        "min": 0.0184,
        "max": 0.05
    },
    "Pref. Salvador": {
        "min": 0.0202,
        "max": 0.05
    },
    "Pref. Guarulhos": {
        "min": 0.0209,
        "max": 0.05
    }
};

let APOIO_RATES_DS = {
    "Bombeiros MG": {
        "min": 0.0204,
        "max": 0.03
    },
    "Def. Pública MG": {
        "min": 0.0204,
        "max": 0.03
    },
    "Estado BA": {
        "min": 0.0196,
        "max": 0.03
    },
    "Estado MS": {
        "min": 0.0175,
        "max": 0.03
    },
    "Estado SC": {
        "min": 0.0200,
        "max": 0.03
    },
    "Grupo I Governos": {
        "min": 0.0220,
        "max": 0.03
    },
    "Grupo II Prefeituras": {
        "min": 0.0204,
        "max": 0.03
    },
    "INSS": {
        "min": 0.0167,
        "max": 0.0185
    },
    "IPSEMG": {
        "min": 0.0204,
        "max": 0.03
    },
    "IPSM": {
        "min": 0.0204,
        "max": 0.03
    },
    "Pref. Contagem": {
        "min": 0.0191,
        "max": 0.0235
    },
    "Pref. Goiânia": {
        "min": 0.0195,
        "max": 0.03
    },
    "Pref. SP": {
        "min": 0.0172,
        "max": 0.0250
    },
    "SEPLAG MG": {
        "min": 0.0204,
        "max": 0.03
    },
    "Tribunais Estaduais": {
        "min": 0.0192,
        "max": 0.03
    },
    "SPPrev": {
        "min": 0.0175,
        "max": 0.03
    },
    "PMMG": {
        "min": 0.0203,
        "max": 0.03
    },
    "Siape": {
        "min": 0.0170,
        "max": 0.018
    },
    "Aeronáutica": {
        "min": 0.0192,
        "max": 0.03
    },
    "Marinha": {
        "min": 0.0193,
        "max": 0.0204
    },
    "Exército": {
        "min": 0.0174,
        "max": 0.0204
    },
    "Tribunais Federais": {
        "min": 0.0206,
        "max": 0.03
    },
    "IPREM": {
        "min": 0.0178,
        "max": 0.0250
    },
    "Pref. Salvador": {
        "min": 0.0183,
        "max": 0.03
    },
    "Pref. Guarulhos": {
        "min": 0.0195,
        "max": 0.03
    }
};

const COMMISSION_TABLES = {
    "Estado MG": [
        { "limit_s_seg": 0.0206, "limit_c_seg": 0.0206, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0208, "limit_c_seg": 0.0208, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0209, "limit_c_seg": 0.0209, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0211, "limit_c_seg": 0.0211, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0212, "limit_c_seg": 0.0212, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0214, "limit_c_seg": 0.0214, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Grupo II Prefeituras": [
        { "limit_s_seg": 0.022, "limit_c_seg": 0.022, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0222, "limit_c_seg": 0.0222, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0223, "limit_c_seg": 0.0223, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0225, "limit_c_seg": 0.0225, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0226, "limit_c_seg": 0.0226, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0228, "limit_c_seg": 0.0228, "table": "Tabela 6", "rate": 0.03 }
    ],
    "INSS": [
        { "limit_s_seg": 0.0169, "limit_c_seg": null, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0170, "limit_c_seg": null, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0172, "limit_c_seg": null, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0174, "limit_c_seg": null, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Pref. Contagem": [
        { "limit_s_seg": 0.0185, "limit_c_seg": 0.0185, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0186, "limit_c_seg": 0.0186, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0188, "limit_c_seg": 0.0188, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0189, "limit_c_seg": 0.0189, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.019, "limit_c_seg": 0.019, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0191, "limit_c_seg": 0.0191, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Pref. Goiânia": [
        { "limit_s_seg": 0.0202, "limit_c_seg": 0.0202, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0203, "limit_c_seg": 0.0203, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0205, "limit_c_seg": 0.0205, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0207, "limit_c_seg": 0.0207, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0209, "limit_c_seg": 0.0209, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.021, "limit_c_seg": 0.021, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Pref. SP": [
        { "limit_s_seg": 0.0184, "limit_c_seg": 0.0184, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0186, "limit_c_seg": 0.0186, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0187, "limit_c_seg": 0.0187, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0189, "limit_c_seg": 0.0189, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0191, "limit_c_seg": 0.0191, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0193, "limit_c_seg": 0.0193, "table": "Tabela 6", "rate": 0.03 }
    ],
    "SPPrev": [
        { "limit_s_seg": 0.0184, "limit_c_seg": 0.0184, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0185, "limit_c_seg": 0.0185, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0187, "limit_c_seg": 0.0187, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0188, "limit_c_seg": 0.0188, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0189, "limit_c_seg": 0.0189, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0191, "limit_c_seg": 0.0191, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Estado MS": [
        { "limit_s_seg": 0.0189, "limit_c_seg": 0.0189, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0191, "limit_c_seg": 0.0191, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0193, "limit_c_seg": 0.0193, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0194, "limit_c_seg": 0.0194, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0196, "limit_c_seg": 0.0196, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0198, "limit_c_seg": 0.0198, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Estado BA": [
        { "limit_s_seg": 0.0192, "limit_c_seg": 0.0192, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0193, "limit_c_seg": 0.0193, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0194, "limit_c_seg": 0.0194, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0196, "limit_c_seg": 0.0196, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0197, "limit_c_seg": 0.0197, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0199, "limit_c_seg": 0.0199, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Estado SC": [
        { "limit_s_seg": 0.0208, "limit_c_seg": 0.0208, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.021, "limit_c_seg": 0.021, "table": "Tabela 2", "rate": 0.01 }
    ],
    "Grupo I Governos": [
        { "limit_s_seg": 0.0219, "limit_c_seg": 0.0219, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0221, "limit_c_seg": 0.0221, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0222, "limit_c_seg": 0.0222, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0223, "limit_c_seg": 0.0223, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0224, "limit_c_seg": 0.0224, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0226, "limit_c_seg": 0.0226, "table": "Tabela 6", "rate": 0.03 }
    ],
    "PMMG": [
        { "limit_s_seg": 0.0202, "limit_c_seg": 0.0202, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0204, "limit_c_seg": 0.0204, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0205, "limit_c_seg": 0.0205, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0207, "limit_c_seg": 0.0207, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0208, "limit_c_seg": 0.0208, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0210, "limit_c_seg": 0.0210, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Tribunais Estaduais": [
        { "limit_s_seg": 0.0201, "limit_c_seg": 0.0201, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0203, "limit_c_seg": 0.0203, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0205, "limit_c_seg": 0.0205, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0206, "limit_c_seg": 0.0206, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0208, "limit_c_seg": 0.0208, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0209, "limit_c_seg": 0.0209, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Siape": [
        { "limit_s_seg": 0.0173, "limit_c_seg": 0.0170, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0174, "limit_c_seg": 0.0171, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0175, "limit_c_seg": 0.0172, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0176, "limit_c_seg": 0.0173, "table": "Tabela 4", "rate": 0.02 }
    ],
    "Aeronáutica": [
        { "limit_s_seg": 0.0203, "limit_c_seg": 0.0203, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0204, "limit_c_seg": 0.0204, "table": "Tabela 2", "rate": 0.01 }
    ],
    "Marinha": [
        { "limit_s_seg": 0.0189, "limit_c_seg": 0.0189, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0191, "limit_c_seg": 0.0191, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0193, "limit_c_seg": 0.0193, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0195, "limit_c_seg": 0.0195, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0197, "limit_c_seg": 0.0197, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0199, "limit_c_seg": 0.0199, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Exército": [
        { "limit_s_seg": 0.0179, "limit_c_seg": 0.0179, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0181, "limit_c_seg": 0.0181, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0183, "limit_c_seg": 0.0183, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0185, "limit_c_seg": 0.0185, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0187, "limit_c_seg": 0.0187, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.019, "limit_c_seg": 0.019, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Tribunais Federais": [
        { "limit_s_seg": 0.0209, "limit_c_seg": 0.0209, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0210, "limit_c_seg": 0.0210, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0212, "limit_c_seg": 0.0212, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0213, "limit_c_seg": 0.0213, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0215, "limit_c_seg": 0.0215, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0216, "limit_c_seg": 0.0216, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Pref. Salvador": [
        { "limit_s_seg": 0.0202, "limit_c_seg": 0.0202, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0203, "limit_c_seg": 0.0203, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0205, "limit_c_seg": 0.0205, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0206, "limit_c_seg": 0.0206, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0207, "limit_c_seg": 0.0207, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0209, "limit_c_seg": 0.0209, "table": "Tabela 6", "rate": 0.03 }
    ],
    "Pref. Guarulhos": [
        { "limit_s_seg": 0.0209, "limit_c_seg": 0.0209, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.021, "limit_c_seg": 0.021, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0212, "limit_c_seg": 0.0212, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0213, "limit_c_seg": 0.0213, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.0215, "limit_c_seg": 0.0215, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0216, "limit_c_seg": 0.0216, "table": "Tabela 6", "rate": 0.03 }
    ],
    "IPREM": [
        { "limit_s_seg": 0.0184, "limit_c_seg": 0.0184, "table": "Tabela 1", "rate": 0.005 },
        { "limit_s_seg": 0.0186, "limit_c_seg": 0.0186, "table": "Tabela 2", "rate": 0.01 },
        { "limit_s_seg": 0.0187, "limit_c_seg": 0.0187, "table": "Tabela 3", "rate": 0.015 },
        { "limit_s_seg": 0.0189, "limit_c_seg": 0.0189, "table": "Tabela 4", "rate": 0.02 },
        { "limit_s_seg": 0.019, "limit_c_seg": 0.019, "table": "Tabela 5", "rate": 0.025 },
        { "limit_s_seg": 0.0192, "limit_c_seg": 0.0192, "table": "Tabela 6", "rate": 0.03 }
    ]
};

let COMMISSION_TABLES_DS = copyObject(COMMISSION_TABLES)
for (const key in COMMISSION_TABLES_DS) {
    COMMISSION_TABLES_DS[key] = [{ "limit_s_seg": 0.0001, "limit_c_seg": 0.0001, "table": "Tabela 1", "rate": 0.001 }]
}

const MIN_REFIN_RATE = 0.0150;

// Convênios temporariamente suspensos / bloqueados (aceita nome ou código do convênio)
const BLOCKED_CONVENIOS = [
    "Pref. Guarulhos",
    "45415"
];

function isConvenioBlocked(convenio) {
    if (convenio === null || convenio === undefined) return false;
    const normalized = String(convenio).trim().toLowerCase();
    return BLOCKED_CONVENIOS.some(item => item.toLowerCase() === normalized);
}

// DAYS360 US NASD Method (equivalent to Excel DAYS360)
function days360(date1, date2) {
    const d1 = new Date(date1 + 'T00:00:00');
    const d2 = new Date(date2 + 'T00:00:00');

    let y1 = d1.getFullYear();
    let m1 = d1.getMonth() + 1;
    let dt1 = d1.getDate();

    let y2 = d2.getFullYear();
    let m2 = d2.getMonth() + 1;
    let dt2 = d2.getDate();

    if (dt1 === 31) dt1 = 30;
    if (dt2 === 31) {
        if (dt1 >= 30) {
            dt2 = 30;
        }
    }

    const isLastDayFeb = (y, m, d) => {
        if (m !== 2) return false;
        const isLeap = (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0));
        const lastD = isLeap ? 29 : 28;
        return d === lastD;
    };

    if (isLastDayFeb(y1, m1, dt1)) {
        dt1 = 30;
        if (isLastDayFeb(y2, m2, dt2)) {
            dt2 = 30;
        }
    }

    return (y2 - y1) * 360 + (m2 - m1) * 30 + (dt2 - dt1);
}

function ehDataValida(valor) {
    return valor instanceof Date && !isNaN(valor.getTime());
}

function diferencaAbsolutaMeses(dataStr1, dataStr2) {
    let d1, d2
    if (ehDataValida(dataStr1))
        d1 = dataStr1;
    else
        d1 = new Date(dataStr1.substring(0, 10) + 'T00:00:00Z');

    if (ehDataValida(dataStr2))
        d2 = dataStr2;
    else
        d2 = new Date(dataStr2.substring(0, 10) + 'T00:00:00Z');

    const anos = d2.getUTCFullYear() - d1.getUTCFullYear();
    const meses = d2.getUTCMonth() - d1.getUTCMonth();

    let diferenca = anos * 12 + meses;

    if (d1.getMonth() > d2.getMonth()) {
        if (d1.getDate() < d2.getDate()) {
            diferenca += 1
        }
    }

    return diferenca
}

function calcularIdadeAnos(dataNascimento, dataReferencia) {
    const nasc = ehDataValida(dataNascimento)
        ? dataNascimento
        : new Date(String(dataNascimento).substring(0, 10) + 'T00:00:00Z');
    const ref = ehDataValida(dataReferencia)
        ? dataReferencia
        : new Date(String(dataReferencia).substring(0, 10) + 'T00:00:00Z');

    if (isNaN(nasc.getTime()) || isNaN(ref.getTime())) {
        return null;
    }

    let idade = ref.getUTCFullYear() - nasc.getUTCFullYear();
    const mesDiff = ref.getUTCMonth() - nasc.getUTCMonth();
    if (mesDiff < 0 || (mesDiff === 0 && ref.getUTCDate() < nasc.getUTCDate())) {
        idade--;
    }
    return idade;
}

// Add months preserving date (Excel EDATE behavior)
function addMonths(startDateStr, months) {
    const d = new Date(startDateStr + 'T00:00:00');
    let y = d.getFullYear();
    let m = d.getMonth() + 1;
    let dt = d.getDate();

    let mNew = m + months;
    let yNew = y + Math.floor((mNew - 1) / 12);
    mNew = ((mNew - 1) % 12 + 1);

    let maxD;
    if (mNew === 2) {
        const isLeap = (yNew % 4 === 0 && (yNew % 100 !== 0 || yNew % 400 === 0));
        maxD = isLeap ? 29 : 28;
    } else if ([4, 6, 9, 11].includes(mNew)) {
        maxD = 30;
    } else {
        maxD = 31;
    }

    let dtNew = Math.min(dt, maxD);
    const pad = (n) => String(n).padStart(2, '0');
    return `${yNew}-${pad(mNew)}-${pad(dtNew)}`;
}

// XIRR Root Solver (Newton-Raphson + Bisection fallback)
function xirr(cashflows, datesStr, guess = 0.1) {
    const dates = datesStr.map(d => new Date(d + 'T00:00:00'));
    const t0 = dates[0].getTime();
    const t = dates.map(d => (d.getTime() - t0) / (1000 * 60 * 60 * 24 * 365));

    let r = guess;
    const maxIter = 1000;
    const tol = 1e-11;

    for (let i = 0; i < maxIter; i++) {
        let f = 0;
        let df = 0;
        for (let j = 0; j < cashflows.length; j++) {
            const frac = t[j];
            const term = Math.pow(1 + r, frac);
            f += cashflows[j] / term;
            df -= frac * cashflows[j] / (term * (1 + r));
        }
        if (Math.abs(f) < tol) return r;
        if (df === 0) break;
        const nextR = r - f / df;
        if (Math.abs(nextR - r) < tol) return nextR;
        r = nextR;
    }

    // Bisection
    let low = -0.999;
    let high = 10.0;
    for (let i = 0; i < 100; i++) {
        let mid = (low + high) / 2;
        let fMid = 0;
        let fLow = 0;
        for (let j = 0; j < cashflows.length; j++) {
            fMid += cashflows[j] / Math.pow(1 + mid, t[j]);
            fLow += cashflows[j] / Math.pow(1 + low, t[j]);
        }
        if (Math.abs(fMid) < 1e-8) return mid;
        if ((fMid > 0) === (fLow > 0)) {
            low = mid;
        } else {
            high = mid;
        }
    }
    return (low + high) / 2;
}

function getBaseRate(rate) {
    if (typeof rate !== 'number') return rate;
    const rem = Math.round(rate * 10000) % 5;
    if (rem === 2 || rem === 7) { // significa que é uma taxa de seguro
        return Math.round((rate + 0.0003) * 10000) / 10000;
    }
    return rate;
}

// Rate to Table Name mapping
function getRefinTableLabel(rate, minRefinRate) {
    if (!minRefinRate) {
        minRefinRate = MIN_REFIN_RATE;
    }
    if (!rate || isNaN(rate)) return "Tabela Refin 1";
    const r = getBaseRate(rate);
    if (r <= 0.0300 + 1e-9) {
        const idx = Math.round((r - minRefinRate) / 0.0005) + 1;
        return `Tabela Refin ${idx}`;
    } else {
        const idx = 31 + Math.round((r - 0.0300) / 0.0010);
        return `Tabela Refin ${idx}`;
    }
}

// Table Name to Rate mapping
function getRefinRateFromLabel(label, comSeguro, convenio) {
    const hasSeguro = (convenio !== "Siape") && (comSeguro === "Sim" || comSeguro === true);
    if (typeof label === 'number') {
        const rem = Math.round(label * 10000) % 5;
        if (hasSeguro && (rem !== 2 && rem !== 7)) {
            return Math.round((label - 0.0003) * 10000) / 10000;
        }
        return label;
    }
    if (!label) return hasSeguro ? MIN_REFIN_RATE - 0.0003 : MIN_REFIN_RATE;

    // If it's a numeric string like "0.018" or "1.8%"
    const labelStr = label.toString().trim();
    if (!isNaN(parseFloat(labelStr)) && !labelStr.includes("Tabela")) {
        let val = parseFloat(labelStr);
        if (val > 1.0) val = val / 100.0;
        const rem = Math.round(val * 10000) % 5;
        if (hasSeguro && (rem !== 2 && rem !== 7)) {
            return Math.round((val - 0.0003) * 10000) / 10000;
        }
        return val;
    }

    const match = labelStr.match(/\d+/);
    if (!match) return hasSeguro ? MIN_REFIN_RATE - 0.0003 : MIN_REFIN_RATE;
    const idx = parseInt(match[0]);
    let baseRate;
    if (idx <= 31) {
        baseRate = Math.round((MIN_REFIN_RATE + (idx - 1) * 0.0005) * 10000) / 10000;
    } else {
        baseRate = Math.round((0.0300 + (idx - 31) * 0.0010) * 10000) / 10000;
    }

    return hasSeguro ? Math.round((baseRate - 0.0003) * 10000) / 10000 : baseRate;
}

// Perform the full Excel simulation
function simulate(inputs) {
    let {
        convenio,
        produto,
        comSeguro,
        dataContrato, // YYYY-MM-DD
        primeiroVencimento, // YYYY-MM-DD
        prazoRefin,
        taxaRefin,
        pmtRefin,
        contracts, // Array of 4 objects { saldo, prazo, pmt }
        dataNascimento, // YYYY-MM-DD (opcional)
        alternativeRates, // object of objects {"Siape": {min: 0.0150, max: 0.0180}}
        comissionsAdded, // object of objects {"Siape": [{"limit_s_seg": 0.0150, "limit_c_seg": 0.0150, "table": "Tabela 1", "rate": 0.005}]
        canal,
        filialId
    } = inputs;

    let RATES = copyObject(APOIO_RATES)
    let COMISSIONS = copyObject(COMMISSION_TABLES)

    if ([6972, 6974, 7115, 7189, 7223, 7226, 7268, 7269, 7270].includes(filialId)) {
        COMISSIONS['INSS'] = [
            { "limit_s_seg": 0.0179, "limit_c_seg": null, "table": "Tabela 1", "rate": 0.005 },
            { "limit_s_seg": 0.018, "limit_c_seg": null, "table": "Tabela 2", "rate": 0.01 },
            { "limit_s_seg": 0.0182, "limit_c_seg": null, "table": "Tabela 3", "rate": 0.015 },
            { "limit_s_seg": 0.0183, "limit_c_seg": null, "table": "Tabela 4", "rate": 0.02 },
            { "limit_s_seg": 0.0184, "limit_c_seg": null, "table": "Tabela 5", "rate": 0.025 },
            { "limit_s_seg": 0.0185, "limit_c_seg": null, "table": "Tabela 6", "rate": 0.03 }
        ]

        RATES.INSS.min = 0.0179
    }

    if (canal?.toUpperCase() === 'DS') {
        RATES = copyObject(APOIO_RATES_DS)
        COMISSIONS = copyObject(COMMISSION_TABLES_DS)
    }

    // permite a substituição de taxas de convênios 
    if (alternativeRates) {
        Object.keys(alternativeRates).forEach(convenio => {
            RATES[convenio] = alternativeRates[convenio];
        });
    }

    // permite acrescentar novas faixas de comissão por convênio
    if (comissionsAdded) {
        Object.keys(comissionsAdded).forEach(convenio => {
            COMISSIONS[convenio] = COMISSIONS[convenio].concat(comissionsAdded[convenio]);
        });
    }

    // Regra de Idade e Prazo Máximo:
    // INSS: Idade mínima 21 anos, máxima 79 anos e 11 meses no final do contrato, prazo máximo de 108 parcelas
    // Com seguro (ou Exército): 79 anos, 11 meses e 30 dias
    // Sem seguro: 75 anos, 11 meses e 30 dias
    const isINSS = typeof convenio === 'string' && convenio.toUpperCase() === 'INSS';

    if (isINSS && prazoRefin > 108) {
        prazoRefin = 108;
    }

    let idadeMinimaNaoAtingida = false;
    if (dataNascimento) {
        if (isINSS) {
            const idadeAnos = calcularIdadeAnos(dataNascimento, dataContrato);
            if (idadeAnos !== null && idadeAnos < 21) {
                idadeMinimaNaoAtingida = true;
            }
        }

        const hasSeguro = (comSeguro === "Sim" || comSeguro === true || convenio === "Exército");
        let maxMonths = 0;
        if (isINSS || hasSeguro) maxMonths = 960;
        else maxMonths = 912;

        const diferencaMeses = maxMonths - diferencaAbsolutaMeses(dataNascimento, dataContrato) - 1;
        if (diferencaMeses < prazoRefin) {
            prazoRefin = diferencaMeses;
        }
    }

    const safeContracts = [...(contracts || [])];
    while (safeContracts.length < 4) {
        safeContracts.push({ saldo: 0, prazo: 0, pmt: 0 });
    }

    // Support taxaRefin passed as label (e.g. "Tabela Refin 7") or decimal number
    const taxaRefinNum = getRefinRateFromLabel(taxaRefin, comSeguro, convenio);
    const refinTableLabel = getRefinTableLabel(taxaRefinNum);

    const carenciaReal = days360(dataContrato, primeiroVencimento);
    const activeContracts = safeContracts.filter(c => c.saldo > 0);
    const hasOtherContracts = activeContracts.length > 1; // Excel: E23>0 or E28>0 or E33>0 (Contratos 2,3,4 active)

    const totalPeriods = prazoRefin;

    // Date array (t=0 to t=120)
    const dates = [dataContrato, primeiroVencimento];
    for (let t = 2; t <= totalPeriods; t++) {
        dates.push(addMonths(primeiroVencimento, t - 1));
    }

    // Days accumulated (AA)
    const aa = [];
    for (let t = 1; t <= totalPeriods; t++) {
        aa.push(carenciaReal + 30 * (t - 1));
    }

    // Compute Refin Cash Flows for each contract
    const refinFlows = [];
    const trocos = [];

    // Refin rates for all contracts. Default to operation refin rate.
    const taxaRefinAnnualized = Math.pow(1 + taxaRefinNum, 12) - 1;

    for (let k = 0; k < 4; k++) {
        const c = safeContracts[k];
        const ac_k = [];

        if (k === 0) {
            // Contrato 1 Refin cash flow logic
            const pmtPort1 = c.pmt;
            const pmtRefin1 = pmtRefin;
            const prazoRemanescente1 = c.prazo;

            for (let t = 1; t <= totalPeriods; t++) {
                if (hasOtherContracts) {
                    ac_k.push((t > prazoRemanescente1 && t <= totalPeriods) ? pmtRefin1 : 0.0);
                } else {
                    if (t > prazoRemanescente1 && t <= totalPeriods) {
                        ac_k.push(pmtRefin1);
                    } else if (t <= prazoRemanescente1) {
                        ac_k.push(pmtRefin - pmtPort1);
                    } else {
                        ac_k.push(0.0);
                    }
                }
            }
        } else {
            // Contratos 2, 3, 4 Refin cash flow logic
            for (let t = 1; t <= totalPeriods; t++) {
                ac_k.push((c.saldo > 0 && t > c.prazo && t <= totalPeriods) ? c.pmt : 0.0);
            }
        }

        // Discounted flow (AD, AG, AJ, AM)
        const ad_k = [];
        for (let t = 1; t <= totalPeriods; t++) {
            const discFactor = Math.pow(1 + taxaRefinAnnualized, aa[t - 1] / 360.0);
            ad_k.push(ac_k[t - 1] / discFactor);
        }

        const troco_k = c.saldo > 0 || k === 0 ? ad_k.reduce((s, x) => s + x, 0) : 0.0;

        trocos.push(troco_k);
        refinFlows.push(ac_k);
    }
    const anFlow = [];
    for (let t = 1; t <= totalPeriods; t++) {
        let totalPmtT = 0.0;
        for (let k = 0; k < 4; k++) {
            const c = safeContracts[k];
            const ab_k_t = (c.saldo > 0 && t <= c.prazo) ? c.pmt : 0.0;
            const ac_k_t = refinFlows[k][t - 1];
            totalPmtT += ab_k_t + ac_k_t;
        }
        anFlow.push(totalPmtT);
    }

    // t=0 cash flow
    let anT0 = 0.0;
    for (let k = 0; k < 4; k++) {
        if (safeContracts[k].saldo > 0 || k === 0) {
            anT0 += -safeContracts[k].saldo - trocos[k];
        }
    }

    const consolidatedCashFlows = [anT0].concat(anFlow);

    // Compute IRR (Taxa Ponderada)
    const xirrAnnual = xirr(consolidatedCashFlows, dates);
    const ratePonderadaRaw = Math.pow(1 + xirrAnnual, 1 / 12.0) - 1;
    const taxaPonderada = Math.trunc(ratePonderadaRaw * 10000 + 1e-9) / 10000; // TRUNC(..., 4)

    // --- AMORTIZATION AND IOF ---
    const pmtConsolidada = activeContracts.length > 0
        ? activeContracts.reduce((sum, c) => sum + c.pmt, 0)
        : pmtRefin;

    const termRate = Math.pow(1 + ratePonderadaRaw, -totalPeriods);
    const pmtFactor = ratePonderadaRaw / (1 - termRate);
    const theoreticalK3 = (pmtConsolidada / pmtFactor) / Math.pow(1 + ratePonderadaRaw, (carenciaReal - 30) / 30.0);

    const refinsNormais = safeContracts.reduce((sum, c) => sum + c.saldo, 0);
    const d3 = theoreticalK3 - refinsNormais;

    const j20 = pmtFactor * d3 * Math.pow(1 + ratePonderadaRaw, (carenciaReal - 30) / 30.0);

    const dailyIof = 0.000082;
    const additionalIof = 0.0038;

    const iofList = [];
    let fPrev = d3;

    for (let t = 1; t <= totalPeriods; t++) {
        const dtDate = new Date(dates[t] + 'T00:00:00');
        const h_t = Math.round((dtDate - new Date(dataContrato + 'T00:00:00')) / (1000 * 60 * 60 * 24));
        const c_t = (t === 1) ? carenciaReal : 30;

        const d_t = fPrev * Math.pow(1 + ratePonderadaRaw, c_t / 30.0);
        const e_t = -j20;
        const f_t = d_t + e_t;
        const g_t = (t === 1) ? (d3 - f_t) : (fPrev - f_t);

        const iof_t = Math.min(h_t, 365) * g_t * dailyIof + g_t * additionalIof;
        iofList.push(iof_t);

        fPrev = f_t;
    }

    const totalIof = iofList.reduce((sum, x) => sum + x, 0);

    // --- INSURANCE WATERFALL ---
    const k14 = safeContracts.reduce((sum, c, idx) => {
        if (c.saldo > 0 || idx === 0) {
            return sum + c.saldo + trocos[idx];
        }
        return sum;
    }, 0);

    const b55 = trocos.reduce((sum, x) => sum + x, 0) - totalIof;

    // Passo 01
    const taxSeguro1 = 0.09;
    const valSolicSeguro1 = (k14 - totalIof) / (1 + taxSeguro1);
    const valSeguro1 = valSolicSeguro1 * taxSeguro1;
    const valLimSeguro1 = b55 * 0.3;
    const limRespeitado1 = valSeguro1 < valLimSeguro1;

    // Passo 02
    const taxSeguro2 = 0.06;
    const valSolicSeguro2 = (k14 - totalIof) / (1 + taxSeguro2);
    const valSeguro2 = valSolicSeguro2 * taxSeguro2;
    const valLimSeguro2 = b55 * 0.3;
    const limRespeitado2 = valSeguro2 < valLimSeguro2;

    // Passo 03
    const taxSeguro3 = 0.03;
    const valSolicSeguro3 = (k14 - totalIof) / (1 + taxSeguro3);
    const valSeguro3 = valSolicSeguro3 * taxSeguro3;
    const valLimSeguro3 = b55 * 0.3; // Note: Excel formula resolved to b55 * 0.3
    const limRespeitado3 = valSeguro3 < valLimSeguro3;

    let aliquotaSeguro = 0.03;
    if (limRespeitado1) {
        aliquotaSeguro = 0.09;
    } else if (limRespeitado2) {
        aliquotaSeguro = 0.06;
    } else if (limRespeitado3) {
        aliquotaSeguro = 0.03;
    }

    const seguroAlíquota = (comSeguro === "Sim" || comSeguro === true) ? aliquotaSeguro : 0.0;
    const totalSeguro = (comSeguro === "Sim" || comSeguro === true)
        ? ((k14 - totalIof) / (1 + seguroAlíquota)) * seguroAlíquota
        : 0.0;

    // --- FINAL OUTPUTS ---
    const troco = trocos.reduce((s, x) => s + x, 0) - (totalIof + totalSeguro);

    // Lookups in Apoio
    const rateLimits = RATES[convenio] || { min: 0.0225, max: 0.05 };
    let minRate = rateLimits.min;
    let maxRate = rateLimits.max;

    const hasSeguro = (comSeguro === "Sim" || comSeguro === true);
    if (hasSeguro && convenio !== 'Siape') {
        minRate = Math.max(0, minRate - 0.0003);
        maxRate = Math.max(0, maxRate - 0.0003);
    }

    const parecerFavoravel = (taxaPonderada >= minRate && taxaPonderada <= maxRate);

    const convenioBloqueado = isConvenioBlocked(convenio)
        || isConvenioBlocked(inputs.convenioId)
        || isConvenioBlocked(inputs.codigoConvenio);
    const isMilitary = ["Marinha", "Exército"].includes(convenio);
    let parecer = "";
    if (convenioBloqueado) {
        parecer = "Não Favorável - Convênio temporariamente suspenso";
    } else if (isMilitary && hasSeguro) {
        parecer = "Não Favorável - Seguro não disponível";
    } else if (idadeMinimaNaoAtingida) {
        parecer = "Não Favorável - Idade mínima não atingida";
    } else if (prazoRefin <= 0) {
        parecer = "Não Favorável - Idade máxima excedida";
    } else {
        parecer = parecerFavoravel ? "Favorável" : "Não Favorável";
    }

    // Commission table lookup
    const mappedGroup = CONVENIO_DE_X_PARA[convenio];
    let comissaoTableText = "";
    let comissaoRate = 0.0;

    if (parecer === "Favorável" && mappedGroup) {
        const table = COMISSIONS[mappedGroup];
        if (table && table.length > 0) {
            const getLimit = (entry) => hasSeguro ? entry.limit_c_seg : entry.limit_s_seg;
            const validEntries = table.filter(entry => getLimit(entry) !== null && getLimit(entry) !== undefined);
            const sorted = [...validEntries].sort((a, b) => getLimit(a) - getLimit(b));

            if (sorted.length > 0) {
                let matchedEntry = null;
                for (let entry of sorted) {
                    const limit = getLimit(entry);
                    if (taxaPonderada + 1e-9 >= limit) {
                        matchedEntry = entry;
                    } else {
                        break;
                    }
                }

                if (matchedEntry) {
                    if (taxaPonderada <= maxRate + 1e-9) {
                        comissaoTableText = `${matchedEntry.table} de comissionamento`;
                        comissaoRate = matchedEntry.rate;
                    } else {
                        comissaoTableText = "Taxa ponderada acima do range da tabela de comissionamento";
                        comissaoRate = 0.0;
                    }
                }
            }
        }
    }

    return {
        carenciaReal,
        theoreticalK3,
        d3,
        totalIof,
        seguroAlíquota,
        totalSeguro,
        trocos,
        troco,
        taxaPonderada,
        taxaRefinNum,
        refinTableLabel,
        minRate,
        maxRate,
        parecer,
        comissaoTableText,
        comissaoRate,
        prazoRefin,
        // Detailed breakdown vectors for UI representation
        dates
    };
}

function getRefinRange(convenio, comSeguro, minRefinRate) {
    let maxRate;
    if (convenio === "Siape") {
        maxRate = 0.0310;
    } else if (convenio === "INSS") {
        maxRate = 0.0220;
    } else {
        maxRate = 0.0400;
    }

    const rates = [];
    let current = maxRate;
    const hasSeguro = (convenio !== "Siape") && (comSeguro === "Sim" || comSeguro === true);

    if (!minRefinRate) {
        minRefinRate = MIN_REFIN_RATE;
    }

    while (current >= minRefinRate - 1e-9) {
        const rateVal = Math.round(current * 10000) / 10000;
        const finalRate = hasSeguro ? Math.round((rateVal - 0.0003) * 10000) / 10000 : rateVal;
        rates.push(finalRate);

        const step = current > 0.0300 + 1e-9 ? 0.0010 : 0.0005;
        current -= step;
    }
    return rates;
}

function getRefinOptions(convenio, comSeguro, minRefinRate) {
    if (!minRefinRate) {
        minRefinRate = MIN_REFIN_RATE;
    }
    const rawRates = getRefinRange(convenio, comSeguro, minRefinRate);
    return rawRates.map(rate => {
        const label = getRefinTableLabel(rate, minRefinRate);
        return {
            label,
            rate,
            value: label
        };
    });
}

function getComissaoTier(sim) {
    if (!sim || sim.parecer !== "Favorável" || !sim.comissaoTableText) return 0;
    const match = sim.comissaoTableText.match(/Tabela (\d+)/i);
    if (match) {
        return parseInt(match[1], 10);
    }
    return 0;
}

// Executa simulações para todas as opções retornadas por getRefinOptions
// e ordena por:
// 1. Tabela de comissionamento (mais altas primeiro)
// 2. Taxa de refin utilizada (mais baixas primeiro)
function simulateAll(inputs) {
    if (!inputs) return [];
    const inputObj = (typeof inputs === 'string') ? { convenio: inputs } : inputs;
    const options = getRefinOptions(inputObj.convenio, inputObj.comSeguro);

    const simulatedOptions = [];

    for (let opt of options) {
        const testInputs = { ...inputObj, taxaRefin: opt.rate };
        const res = simulate(testInputs);
        simulatedOptions.push({
            ...opt,
            simulation: res
        });
    }

    simulatedOptions.sort((a, b) => {
        const tierA = getComissaoTier(a.simulation);
        const tierB = getComissaoTier(b.simulation);
        if (tierB !== tierA) {
            return tierB - tierA; // Maior tabela de comissionamento primeiro
        }
        return a.rate - b.rate; // Menor taxa refin primeiro
    });

    return simulatedOptions;
}

// Emulates Excel VBA macro EncontrarTaxaIdeal()
// Lógica atualizada: menor taxa refin favorável que atinja a MAIOR comissão
function findIdealRefinRate(inputs) {
    const simulatedOptions = simulateAll(inputs);

    // Filtrar apenas opções com Parecer Favorável
    const favorableOptions = simulatedOptions.filter(opt => opt.simulation.parecer === "Favorável");

    if (favorableOptions.length > 0) {
        return favorableOptions[0];
    }
    return null; // se nenhuma for favorável
}

module.exports = {
    days360,
    addMonths,
    xirr,
    simulate,
    getRefinRange,
    getRefinOptions,
    getRefinTableLabel,
    getRefinRateFromLabel,
    findIdealRefinRate,
    simulateAll,
    CONVENIO_DE_X_PARA,
    APOIO_RATES,
    COMMISSION_TABLES,
    BLOCKED_CONVENIOS,
    isConvenioBlocked
};
