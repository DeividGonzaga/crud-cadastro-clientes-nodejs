Diferença entre os quatro comandos
Quero que você memorize o papel de cada um, não apenas o nome.

Comando	                        O que faz
JSON.stringify()	        JavaScript → texto JSON
JSON.parse()	            Texto JSON → JavaScript
fs.writeFileSync()	      Grava texto no arquivo
fs.readFileSync()	        Lê texto do arquivo


Quero que guarde este fluxo:

Ao cadastrar um cliente
  Array JavaScript
  JSON.stringify()
  Arquivo database.json no disco


Ao consultar os clientes
  Arquivo database.json no disco
  fs.readFileSync()
  Texto JSON
  JSON.parse()
  Array JavaScript recuperado