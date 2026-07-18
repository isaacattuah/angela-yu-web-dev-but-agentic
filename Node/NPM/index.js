// var generateName = require('sillyname'); // CommonJS

import generateName from 'sillyname'; // ES6
import superheroes from 'superheroes';
import {randomSuperhero} from 'superheroes'

var sillyName = generateName();

console.log(`My name is ${sillyName}.`);
console.log(`I am a ${randomSuperhero()}.`);