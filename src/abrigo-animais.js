class AbrigoAnimais {

  constructor() {
    this.animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };
    this.brinquedosValidos = new Set(Object.values(this.animais).flatMap(a => a.brinquedos));
  }

  _temBrinquedos(brinquedosPessoa, nomeAnimal) {
    const brinquedosRequeridos = this.animais[nomeAnimal].brinquedos;
    if (nomeAnimal === 'Loco') {
      return brinquedosRequeridos.every(b => brinquedosPessoa.includes(b));
    }
    let indiceRequerido = 0;
    for (const brinquedo of brinquedosPessoa) {
      if (brinquedo === brinquedosRequeridos[indiceRequerido]) {
        indiceRequerido++;
      }
      if (indiceRequerido === brinquedosRequeridos.length) {
        return true;
      }
    }
    return false;
  }
  
  _temDuplicados(array) {
      return new Set(array).size !== array.length;
  }

  encontraPessoas(brinquedosPessoa1Str, brinquedosPessoa2Str, animaisConsiderarStr) {
    const animaisConsiderar = animaisConsiderarStr.split(',').map(s => s.trim());
    const brinquedosPessoa1 = brinquedosPessoa1Str ? brinquedosPessoa1Str.split(',').map(s => s.trim()) : [];
    const brinquedosPessoa2 = brinquedosPessoa2Str ? brinquedosPessoa2Str.split(',').map(s => s.trim()) : [];

    if (this._temDuplicados(animaisConsiderar) || animaisConsiderar.some(a => !this.animais[a])) {
      return { erro: 'Animal inválido' };
    }
    if (this._temDuplicados(brinquedosPessoa1) || this._temDuplicados(brinquedosPessoa2) || [...brinquedosPessoa1, ...brinquedosPessoa2].some(b => !this.brinquedosValidos.has(b))) {
      return { erro: 'Brinquedo inválido' };
    }

    let adocoesPessoa1 = 0;
    let adocoesPessoa2 = 0;
    const resultados = [];

    for (const animal of animaisConsiderar) {
      let p1TemBrinquedos = this._temBrinquedos(brinquedosPessoa1, animal);
      let p2TemBrinquedos = this._temBrinquedos(brinquedosPessoa2, animal);

      let p1EhElegivel = p1TemBrinquedos && (animal !== 'Loco' || (animal === 'Loco' && adocoesPessoa1 > 0));
      let p2EhElegivel = p2TemBrinquedos && (animal !== 'Loco' || (animal === 'Loco' && adocoesPessoa2 > 0));
      
      if (p1EhElegivel && p2EhElegivel) {
        resultados.push(`${animal} - abrigo`);
      } else if (p1EhElegivel) {
        if (adocoesPessoa1 < 3) {
          adocoesPessoa1++;
          resultados.push(`${animal} - pessoa 1`);
        } else {
          resultados.push(`${animal} - abrigo`);
        }
      } else if (p2EhElegivel) {
        if (adocoesPessoa2 < 3) {
          adocoesPessoa2++;
          resultados.push(`${animal} - pessoa 2`);
        } else {
          resultados.push(`${animal} - abrigo`);
        }
      } else {
        resultados.push(`${animal} - abrigo`);
      }
    }
    
    resultados.sort();
    return { lista: resultados };
  }
}

export { AbrigoAnimais as AbrigoAnimais };