document.getElementById("btnParagrafo").addEventListener("click", function() {
    var texto = document.querySelector(".paragrafo").textContent;
    document.getElementById("inputParagrafo").value = texto;
});