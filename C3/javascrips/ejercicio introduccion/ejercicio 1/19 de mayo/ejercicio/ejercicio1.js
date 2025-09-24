let texto = ["Este es un ejemplo de un texto que es ideal para procesar"]
const arrtexto = texto.split(" ");

const mapPA1 = new Map();
arrtexto.foreach(pal => mapPA1.set(pal, mapPA1.has(pal) ? mapPA1.get(pal)+1 :1));

mapPA1.forEach((k, v) => console(k, "\t\t", v));