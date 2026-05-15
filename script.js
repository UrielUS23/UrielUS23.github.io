function obtenerMatriz(){
    let m = [];
    for(let i=0;i<3;i++){
        m[i]=[];
        for(let j=0;j<4;j++){
            let valor = parseFloat(
                document.getElementById(`m${i}${j}`).value
            );
            m[i][j] = isNaN(valor) ? 0 : valor;
        }
    }
    return m;
}

function decimalAFraccion(decimal){
    if(Number.isInteger(decimal)){
        return decimal.toString();
    }

    let tolerancia = 1.0E-6;
    let numerador = 1;
    let denominador = 1;
    let fraccion = numerador / denominador;

    while(Math.abs(decimal - fraccion) > tolerancia){
        if(fraccion < decimal){
            numerador++;
        }else{
            denominador++;
            numerador = Math.round(decimal * denominador);
        }
        fraccion = numerador / denominador;
    }

    return numerador + "/" + denominador;
}

function matrizTextoFraccion(m){
    let texto = "";
    for(let i=0;i<3;i++){
        texto += "| ";
        for(let j=0;j<4;j++){
            texto += decimalAFraccion(m[i][j])
            .toString()
            .padStart(8," ");
        }
        texto += " |\n";
    }
    return texto;
}

function agregarPaso(titulo,m){
    const pasos = document.getElementById("pasos");
    pasos.innerHTML += `
        <div class="step">
            <strong>${titulo}</strong>
            <div class="matrix-view">${matrizTextoFraccion(m)}</div>
        </div>
    `;
}

function resolver(){
    let m = obtenerMatriz();
    document.getElementById("pasos").innerHTML = "";
    agregarPaso("Matriz Inicial",m);
    gaussJordan(m);

    document.getElementById("resultado").innerHTML = `
        <div class="result">
            <strong>Resultado Final</strong><br><br>
            a = ${decimalAFraccion(m[0][3])}<br>
            b = ${decimalAFraccion(m[1][3])}<br>
            c = ${decimalAFraccion(m[2][3])}
        </div>
    `;
}

function gaussJordan(m){
    const filas = 3;
    const columnas = 4;

    for(let i=0;i<filas;i++){
        let pivote = m[i][i];

        if(pivote !== 0){
            for(let j=0;j<columnas;j++){
                m[i][j] = m[i][j] / pivote;
            }

            agregarPaso(
                `R${i+1} = R${i+1} / ${decimalAFraccion(pivote)}`,
                copiarMatriz(m)
            );
        }

        for(let k=0;k<filas;k++){
            if(k !== i){
                let factor = m[k][i];

                for(let j=0;j<columnas;j++){
                    m[k][j] =
                    m[k][j] - factor * m[i][j];
                }

                agregarPaso(
                    `R${k+1} = R${k+1} - (${decimalAFraccion(factor)} × R${i+1})`,
                    copiarMatriz(m)
                );
            }
        }
    }
}

function copiarMatriz(m){
    return m.map(fila => [...fila]);
}