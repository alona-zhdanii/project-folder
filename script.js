/*************************
 * 1. CLASS CIRCLE
 *************************/

class Circle {
  constructor(radius) {
    this._radius = radius;
  }

  // get радіуса
  get radius() {
    return this._radius;
  }

  // set радіуса
  set radius(value) {
    if (value > 0) {
      this._radius = value;
    } else {
      console.log("Радіус має бути більше 0");
    }
  }

  // get діаметра
  get diameter() {
    return this._radius * 2;
  }

  // площа кола
  getArea() {
    return Math.PI * this._radius ** 2;
  }

  // довжина кола
  getCircumference() {
    return 2 * Math.PI * this._radius;
  }
}

// демонстрація
const circle = new Circle(5);

console.log("=== CIRCLE ===");
console.log("Радіус:", circle.radius);
console.log("Діаметр:", circle.diameter);
console.log("Площа:", circle.getArea().toFixed(2));
console.log("Довжина:", circle.getCircumference().toFixed(2));

circle.radius = 10;
console.log("Новий радіус:", circle.radius);



/*************************
 * 2. MARKER
 *************************/

class Marker {
  constructor(color, inkLevel) {
    this.color = color;
    this.inkLevel = inkLevel; // у %
  }

  print(text) {
    let result = "";
    for (let char of text) {
      if (this.inkLevel <= 0) break;

      result += char;

      if (char !== " ") {
        this.inkLevel -= 0.5;
      }
    }

    console.log(`%c${result}`, `color:${this.color}`);
    console.log("Залишок чорнил:", this.inkLevel.toFixed(1) + "%");
  }
}

class RefillableMarker extends Marker {
  refill(amount) {
    this.inkLevel += amount;
    if (this.inkLevel > 100) this.inkLevel = 100;
  }
}

// демонстрація
console.log("=== MARKER ===");

const marker = new Marker("blue", 10);
marker.print("Привіт Альона, це тест маркера!");

const refillMarker = new RefillableMarker("red", 5);
refillMarker.print("Червоний маркер...");
refillMarker.refill(20);
console.log("Після заправки:", refillMarker.inkLevel + "%");
refillMarker.print(" Продовжуємо писати!");



/*************************
 * 3. EMPLOYEE + EMPTABLE
 *************************/

class Employee {
  constructor(name, position, salary) {
    this.name = name;
    this.position = position;
    this.salary = salary;
  }
}

class EmpTable {
  constructor(employees) {
    this.employees = employees;
  }

  getHtml() {
    let html = `
      <h2>Працівники банку</h2>
      <table border="1" cellpadding="8" cellspacing="0">
        <tr>
          <th>Імʼя</th>
          <th>Посада</th>
          <th>Зарплата</th>
        </tr>
    `;

    this.employees.forEach(emp => {
      html += `
        <tr>
          <td>${emp.name}</td>
          <td>${emp.position}</td>
          <td>${emp.salary}</td>
        </tr>
      `;
    });

    html += "</table>";
    return html;
  }
}

// демонстрація
console.log("=== EMPLOYEES ===");

const employees = [
  new Employee("Альона", "Frontend developer", 25000),
  new Employee("Олег", "Manager", 30000),
  new Employee("Ірина", "Designer", 22000)
];

const table = new EmpTable(employees);

document.getElementById("output").innerHTML = table.getHtml();
