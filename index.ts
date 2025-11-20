// Définir l'interface Vehicle
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Implémenter la classe Car
class Car implements Vehicle {
  constructor(
    public make: string,
    public model: string,
    public year: number
  ) {}

  start(): void {
    console.log("Car engine started");
  }
}

// Créer une instance de Car
const myCar = new Car("Toyota", "Corolla", 2020);

// Appeler la méthode start
myCar.start();
