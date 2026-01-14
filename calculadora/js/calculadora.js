$(document).ready(function(){

    var valor_display = "";
    var primeiroValor = "";
    var operadorAtual = "";


    function atualizar_display(valor = valor_display){
        $("#display").val(valor_display);
    }
        $(".numero").click(function(){
                var numero = $(this).text();
                    if (numero === ".") {

                    if (valor_display === "") {
                        valor_display = "0.";
                        atualizar_display();
                        return;
                    }

                    if (valor_display.includes(".")) {
                        return;
                    }
                }

        valor_display += numero;
        atualizar_display();
});

$(".operador").click(function () {
    var operador = $(this).text();

    if (operador === "%") {
        if (valor_display !== "") {
            valor_display = (parseFloat(valor_display) / 100).toString();
            atualizar_display();
        }
        return;
    }

    if (valor_display === "") return;

    if (primeiroValor !== "" && operadorAtual !== "") {
        var a = parseFloat(primeiroValor);
        var b = parseFloat(valor_display);

        switch (operadorAtual) {
            case "+":
                valor_display = (a + b).toString();
                break;
            case "-":
                valor_display = (a - b).toString();
                break;
            case "x":
                valor_display = (a * b).toString();
                break;
            case "÷":
                valor_display = (a / b).toString();
                break;
        }

        atualizar_display();
        primeiroValor = valor_display;
    } else {
        primeiroValor = valor_display;
    }

    operadorAtual = operador;
    valor_display = "";
});

    $(".limpar").click(function(){
        valor_display = "";
        atualizar_display();
    });

    $(".inverter").click(function(){
            valor_display = (valor_display * (-1));
            atualizar_display();
    });

    $(".numero11").click(function(){
        
    });

    function calcular(expr){
        expr = expr.replace(/÷/g,"/").replace(/x/g,"*").replace(/%/g,"/100");
        var numeros = expr.split(/[\+\-\*\/]/).map(Number);
        var operadores = expr.replace(/[0-9.]/g,"").split("");
        for(var i=0;i<operadores.length;i++){
            if(operadores[i]=="*"||operadores[i]=="/"){
                var res = operadores[i]=="*"? numeros[i]*numeros[i+1] : numeros[i]/numeros[i+1];
                numeros.splice(i,2,res);
                operadores.splice(i,1);
                i--;
            }
        }
        var resultado = numeros[0];
        for(var i=0;i<operadores.length;i++){
            if(operadores[i]=="+") resultado += numeros[i+1];
            if(operadores[i]=="-") resultado -= numeros[i+1];
        }
        return resultado;
    }

$(".igual").click(function () {

    if (valor_display === "") {
        valor_display = primeiroValor;
    }

    if (primeiroValor === "" || operadorAtual === "") return;

    var a = parseFloat(primeiroValor);
    var b = parseFloat(valor_display);
    var resultado;

    switch (operadorAtual) {
        case "+":
            resultado = a + b;
            break;
        case "-":
            resultado = a - b;
            break;
        case "x":
            resultado = a * b;
            break;
        case "÷":
            resultado = a / b;
            break;
    }

    valor_display = resultado.toString();
    atualizar_display();

    primeiroValor = "";
    operadorAtual = "";
});
});
