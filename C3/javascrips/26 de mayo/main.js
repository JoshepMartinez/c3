const url = new URL("htpp://www.isabelacarrillo.com/perfil?name=isabela&apellido=carrillo")

console.log(url.protocol)
console.log(url.hostname)
console.log(url.host)

console.log(typeof(url.search))
console.log(url.search)

let parametros = url.searchParams;
parametros.append("mejor amigo", "jesus")

console.log(url)

parametros.entries().forEach(Element => console.table(Element))

console.log(URL.canParse("htpp://www.isabelacarrillo.com/perfil?name=isabela&apellido=carrillo"))