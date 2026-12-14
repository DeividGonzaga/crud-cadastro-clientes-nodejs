const fs = require("fs")

let customers = [];

function addCustomer(name, address, cpf){

  const id = customers.length > 0 
      ? customers[customers.length - 1].id + 1 
      : 1;

  customers.push({
    name: name,
    address: address,
    cpf: cpf,
    id: id
  })

  //primeiro parametro é o nome do arquivo que vc quer e a extensao dele
  //segundo parametro o metodo que vc quer usar no nosso caso usar o mais usado em JS que é o JSON
  fs.writeFileSync("database.json", JSON.stringify(customers))

  return id
}

function deleteCustomer(id, newData){
  const customerIndex = customers.findIndex(customer => customer.id === Number(id))
  if(customerIndex === -1){
    return false
  }

  customers.splice(customerIndex, 1);

  fs.writeFileSync("database.json", JSON.stringify(customers))

  return true;
}

function updateCustomer(id, newData){
  const customerIndex = customers.findIndex(customer => customer.id === Number(id))
  if(customerIndex === -1){
    return false
  }

  const customer = customers[customerIndex];
  if(newData.name){
    customer.name = newData.name;
  }
  
  if(newData.address){
    customer.address = newData.address 
  };
  
  if(newData.cpf){
    customer.cpf = newData.cpf;
  }

  customers[customerIndex] = customer;

  fs.writeFileSync("database.json", JSON.stringify(customers))

  return true;
}
function getCustomers(){

  //agora vamos ler do arquivo
  //primeiro parametro é o arquivo que vc quer ler
  //segundo é o formato de texto
  const customersString = fs.readFileSync("database.json", "utf-8");
  customers = JSON.parse(customersString);
  return customers;
}

function getCustomer(id){
  return customers.find(customer => customer.id === Number(id))
}


module.exports = {
  addCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer,
  getCustomer
}
