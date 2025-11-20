"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Implémenter la classe Car
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
// Créer une instance de Car
const myCar = new Car("Toyota", "Corolla", 2020);
// Appeler la méthode start
myCar.start();
//# sourceMappingURL=index.js.map