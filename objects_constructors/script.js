function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = () => {
        let isRead
        if (this.read) {
            isRead = "already read";
        } else {
            isRead = "not read yet"
        }
        return `${title} by ${author}, ${pages} pages, ${isRead}`
    };
}

function Person(name) {
    this.name = name;
}

Person.prototype.sayName = function() {
    console.log(`Hello, I'm ${this.name}`);
}

function Player(name, marker) {
    this.name = name;
    this.marker = marker;
}

Player.prototype.getMarker = function() {
    console.log(`My marker is ${this.marker}`)
}

Object.setPrototypeOf(Player.prototype, Person.prototype);

const player1 = new Player('steve', 'X');
const player2 = new Player('also steve', 'O');

player1.sayName(); // logs 'steve'
player2.sayName(); // logs 'also steve'

player1.getMarker();
player2.getMarker();