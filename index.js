const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');
const rl = readline.createInterface({ input, output });
const database = require("./database")

async function listCustomers(){
  console.clear();
  console.log("Clientes Cadastrados")
  console.log("ID | Nome | Endereço | CPF")

  const customers = database.getCustomers();

  for(let i = 0; i < customers.length; i++){
  const customer = customers[i];
  console.log(`${customer.id} | ${customer.name} | ${customer.address} | ${customer.cpf}`)
  }

  await rl.question('Pressione enter para continuar...');
  printMenu();
}

function validateId(id){
  return id > 0;
}

function validateName(name){
  if(!name){
    return false;
  }
  else if (name.trim().indexOf(" ") === -1){
    return false 
  }
  return true;
}

function validateAddress(address){
  if(!address){
    return false;
  }
  if(address.length < 5){
    return false;
  }
  return true;
}

function validateNameUpdate(name){
  if(!name){
    return true;
  }
  else if (name.trim().indexOf(" ") === -1){
    return false 
  }
  return true;
}

function validateAddressUpdate(address){
  if(!address){
    return true;
  }
  if(address.length < 5){
    return false;
  }
  return true;
}

function validateDeleted(choice){
  choice = choice.toUpperCase();
  return choice === "S" || choice === "N"
}

async function getAnswer(question, errorMessage, validationFunction){
  let answer = ""
  do {
    answer = await rl.question(question)
    if(!validationFunction(answer)){
      console.log(errorMessage)
    }
  } while(!validationFunction(answer));

  return answer;
}

async function startCadastretion(){
  console.clear();
  const name = await getAnswer('Qual é o nome do Cliente? ', "Nome inválido, tente novamente", validateName);
  const address = await getAnswer('Qual é o endereço do Cliente? ', "Endereço inválido, tente novamente", validateAddress);
  const cpf = await getAnswer('Qual é o cpf do Cliente? ', "cpf inválido, tente novamente", () => {return true});

  const id = database.addCustomer(name, address, cpf)

  console.log(`Cliente Cadastrado com sucesso com id: ${id}`)
  await rl.question('Pressione enter para continuar...');
  printMenu();
}

async function startUpdateCustomer(){
  console.clear();

  const id = await getAnswer('Qual é o ID do Cliente? ', "ID inválido, tente novamente", validateId);
  const name = await getAnswer('Qual é o novo nome do Cliente? Deixe em branco para manter o mesmo ', "Nome inválido, tente novamente", validateNameUpdate);
  const address = await getAnswer('Qual é o novo endereço do Cliente? Deixe em branco para manter o mesmo ', "Endereço inválido, tente novamente", validateAddressUpdate);
  const cpf = await getAnswer('Qual é o novo cpf do Cliente? Deixe em branco para manter o mesmo ', "cpf inválido, tente novamente", () => {return true});

  const result = database.updateCustomer(id, { name, address, cpf })

  if(result){
    console.log(`Cliente Atualizado com sucesso!`)
  } else {
    console.log("Falha na Atualização!")
  }
  await rl.question('Pressione enter para continuar...');
  printMenu();
}


async function startDeleteCustomer(){
  console.clear();

  const id = await getAnswer('Qual é o ID do Cliente? ', "ID inválido, tente novamente", validateId);

  const customer = database.getCustomer(id)

  const choice = await getAnswer(`Tem certeza que deseja excluir o Cliente ${customer.name} S/N `, "Opção inválida! Tente novamente", validateDeleted);

  if(choice.toUpperCase() === "S"){
    const result = database.deleteCustomer(id)

    if(result){
    console.log(`Cliente excluido com sucesso!`)
    } else {
    console.log("Falha na exclusão!")
    }
  }

  await rl.question('Pressione enter para continuar...');
  printMenu();
  
}


async function printMenu(){
console.clear();

console.log("Menu:");
console.log("1 - Ver Clientes");
console.log("2 - Cadastrar Cliente");
console.log("3 - Atualizar Cliente");
console.log("4 - Excluir Cliente");
console.log("5 - Encerrar");

const answer = await rl.question('Qual opção voce deseja? ');
  console.log(answer);

switch (answer) {
  case "1": listCustomers();
  break;
  case "2": startCadastretion();
  break;
  case "3": startUpdateCustomer();
  break;
  case "4": startDeleteCustomer();
  break;
  case "5": {
    console.clear()
    process.exit(0)
  };
  default: console.log("Opção inválida, tente novamente.");
}

await rl.question('Pressione enter para continuar...');
printMenu();
  
}

printMenu();
database.getCustomers();