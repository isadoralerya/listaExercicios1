document.getElementById("btnCursos").addEventListener
("click", function() {

    let cursos = document.getElementById("ListaCursos").children.length;

    document.getElementById("resultado").value = cursos;
});