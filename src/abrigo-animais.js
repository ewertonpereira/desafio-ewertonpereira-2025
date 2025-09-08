class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimaisStr) {
    const animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    const listaPessoa1 = brinquedosPessoa1.split(",");
    const listaPessoa2 = brinquedosPessoa2.split(",");
    const ordem = ordemAnimaisStr.split(",");

    for (let nomeAnimal of ordem) {
      if (!animais[nomeAnimal]) return { erro: "Animal inválido" };
    }

    // validacao brinquedos duplicados 
    function temDuplicado(lista) {
      return new Set(lista).size !== lista.length;
    }

    if (temDuplicado(listaPessoa1) || temDuplicado(listaPessoa2)) {
      return { erro: "Brinquedo inválido" };
    }

    // função subsequencia 
    function podeAdotar(brinquedosPessoa, brinquedosAnimal) {
      let i = 0, j = 0;
      while (i < brinquedosPessoa.length && j < brinquedosAnimal.length) {
        if (brinquedosPessoa[i] === brinquedosAnimal[j]) j++;
        i++;
      }
      return j === brinquedosAnimal.length;
    }

    // função loco 
    function podeAdotarLoco(brinquedosPessoa, brinquedosAnimal, totalAnimais) {
      if (totalAnimais <= 1) return false;
      return brinquedosAnimal.every(b => brinquedosPessoa.includes(b));
    }

    let resultado = [];
    const contagemAnimais = { "pessoa 1": 0, "pessoa 2": 0 };

    for (let nomeAnimal of ordem) {
      const animal = animais[nomeAnimal];

      let adotadoPor1, adotadoPor2;
      if (nomeAnimal === "Loco") {
        adotadoPor1 = podeAdotarLoco(listaPessoa1, animal.brinquedos, ordem.length);
        adotadoPor2 = podeAdotarLoco(listaPessoa2, animal.brinquedos, ordem.length);
      } else {
        adotadoPor1 = podeAdotar(listaPessoa1, animal.brinquedos);
        adotadoPor2 = podeAdotar(listaPessoa2, animal.brinquedos);
      }

      let destino = "abrigo";

      if (adotadoPor1 && !adotadoPor2 && contagemAnimais["pessoa 1"] < 3) destino = "pessoa 1";
      else if (!adotadoPor1 && adotadoPor2 && contagemAnimais["pessoa 2"] < 3) destino = "pessoa 2";
      else if (adotadoPor1 && adotadoPor2) {
        if (animal.tipo === "gato") destino = "abrigo";
        else destino = "abrigo";
      }

      if (destino === "pessoa 1") contagemAnimais["pessoa 1"]++;
      if (destino === "pessoa 2") contagemAnimais["pessoa 2"]++;

      resultado.push(`${nomeAnimal} - ${destino}`);
    }

    resultado.sort();
    return { lista: resultado };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
