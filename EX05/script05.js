var discplina = document.getElementsByTagName("li");

document.getElementById("btnD1").addEventListener
("click", function() {
    document.getElementById("inputD1").value = discplina[0].textContent;
});

document.getElementById("btnD2").addEventListener
("click", function() {
    document.getElementById("inputD2").value = discplina[1].textContent;
});

document.getElementById("btnD3").addEventListener
("click", function() {
    document.getElementById("inputD3").value = discplina[2].textContent;
});

document.getElementById("btnTodas").addEventListener
("click", function() {
    var todosItens = document.querySelectorAll("li");
    var texto = [];
    todosItens.forEach(function(item) {
        texto.push(item.textContent);
    });

document.getElementById('inputTodas').value = texto.join(', ');
});