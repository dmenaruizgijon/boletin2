<?php
$nombre = $_POST["minombre"];
$sexo = $_POST["misexo"];
$altura = $_POST["mialtura"];
$fecha = $_POST["mifecha"];
$semana = $_POST["misemana"];
$observaciones = $_POST["miobservaciones"];

if (isset($_POST["mifumador"])) {
    $fumador = "Si";
    if ($_POST["micigarrillos"] == "1") {
        $cigarrillos = "Entre 1 y 5 cigarrillos/dia";
    } elseif ($_POST["micigarrillos"] == "2") {
        $cigarrillos = "Entre 6 y 10 cigarrillos/dia";
    } else {
        $cigarrillos = "Más de 10 cigarrillos/dia";
    }
} else {
    $fumador = "No";
    $cigarrillos = "";
}

echo "Nombre: $nombre<br>";
echo "Sexo: $sexo<br>";
echo "Altura: $altura cm<br>";
echo "Fecha nac.: $fecha<br>";
echo "Semana: $semana<br>";
echo "Fumador: $fumador<br>";
if ($fumador == "Si") {
    echo "Cigarrillos: $cigarrillos<br>";
}
echo "Observaciones: $observaciones<br>";
?>