// Sistema simples de hamburgueria em JavaScript

class Hamburguer {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }
}

class Pedido {
  constructor() {
    this.itens = [];
  }

  adicionarItem(hamburguer, quantidade) {
    this.itens.push({ hamburguer, quantidade });
  }

  calcularTotal() {
    let total = 0;

    this.itens.forEach(item => {
      total += item.hamburguer.preco * item.quantidade;
    });

    return total;
  }

  mostrarPedido() {
    console.log("🍔 Pedido da Hamburgueria:");
    console.log("-------------------------");

    this.itens.forEach(item => {
      console.log(
        `${item.quantidade}x ${item.hamburguer.nome} - R$ ${(
          item.hamburguer.preco * item.quantidade
        ).toFixed(2)}`
      );
    });

    console.log("-------------------------");
    console.log(`Total: R$ ${this.calcularTotal().toFixed(2)}`);
  }
}

// Cardápio
const xBurger = new Hamburguer("X-Burger", 18.9);
const xSalada = new Hamburguer("X-Salada", 22.5);
const baconBurger = new Hamburguer("Bacon Burger", 27.0);

// Criando pedido
const pedidoCliente = new Pedido();

pedidoCliente.adicionarItem(xBurger, 2);
pedidoCliente.adicionarItem(xSalada, 1);
pedidoCliente.adicionarItem(baconBurger, 1);

// Exibir pedido
pedidoCliente.mostrarPedido();