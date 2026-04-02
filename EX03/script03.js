document.getElementById("btnPrimeiroCurso").addEventListener("click", function(){

    var texto = document.querySelector("li").textContent;

    document.getElementById("inputPrimeiroCurso").value = texto;
});