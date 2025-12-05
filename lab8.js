// Task 1.1
function Book(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
}
// Task 1.2
Book.prototype.getSummary = function() {
    return `Книга '${this.title}' написана ${this.author} у ${this.year} році.`;
};
// Task 1.3
const book1 = new Book("Мистецтво війни", "Сунь-Цзи", 500);
const book2 = new Book("1984", "Джордж Орвелл", 1949);

console.log(book1.getSummary());
console.log(book2.getSummary());

console.log(book1.__proto__ === Book.prototype); 
// Task 1.4
Array.prototype.getLastElement = function() {
    return this[this.length - 1];
};

const nums = [5, 10, 15, 20];
console.log(nums.getLastElement()); 
// Task 2.1
class Publication {
    static type = "General Publication";

    constructor(title, year) {
        this.title = title;
        this.year = year;
    }

    static isRecent(publicationYear) {
        return publicationYear > 2020;
    }
}

console.log(Publication.type);
console.log(Publication.isRecent(2022)); 
// Task 2.2
class Magazine extends Publication {
    constructor(title, year, issue) {
        super(title, year);
        this.issue = issue;
    }

    // Task 2.3
    #isDigital;

    get digitalStatus() {
        return this.#isDigital;
    }

    set setDigital(value) {
        this.#isDigital = value;
    }

    // Task 2.4
    getYearInfo() {
        return `Рік: ${this.year}`;
    }
}
class Newspaper extends Magazine {
    getYearInfo() {
        return super.getYearInfo() + " (видається щоденно).";
    }
}

const news = new Newspaper("Daily News", 2024, "№15");
console.log(news.getYearInfo());
// Task 3.1
const objA = new Publication("Some Pub", 2021);
const objB = new Magazine("Tech Today", 2022, "№5");

console.log(objA instanceof Publication); 
console.log(objB instanceof Magazine);    
console.log(objB instanceof Publication); 