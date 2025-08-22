// Tasks
// 1. Define the Vehicle Class:
// ○ The constructor should include properties: type, make, model, year,
// and mileage.
// ○ Use default values for mileage (e.g., 0).
class FleetManagement{
    constructor (type, make, model, year, mileage = 0){
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage
    }
// 2. Add Methods:
// ○ drive(distance): Increases the vehicle’s mileage by the given
// distance (in kilometers or miles).
// ○ getDetails(): Returns a formatted string describing the vehicle’s
// details.
    drive(distance){
        return this.mileage += distance,
        console.log(`Driven ${distance} miles. New mileage: ${this.mileage} miles`);
    };
    getDetails(){
        console.log(`This vehicle is a ${this.type}. The make is ${this.make}, the model is ${this.model}, the year is ${this.year}, and has a mileage of ${this.mileage} miles.\n`);
    };
};
// 3. Create and Use Vehicle Objects:
// ○ Instantiate at least three vehicle objects with different properties (e.g.,
// a car, a truck, and a motorcycle).
// ○ Use the drive method to simulate trips and update mileage.
// ○ Use the getDetails method to print each vehicle’s updated
// information.
let mySUV = new FleetManagement("SUV", "Honda", "CR-V", 2017);
mySUV.drive(100);
mySUV.getDetails();
let myMotorcycle = new FleetManagement("motorcycle", "Yamaha", "XS850", 1980, 28000);
myMotorcycle.drive(5000);
myMotorcycle.getDetails();
let car = new FleetManagement("Sedan", "VW", "Pasat", 2023, 560);
car.drive(1000);
car.getDetails();
