class LibraryItem {
constructor(title, id){
this.title = title;
this. id = id;
this.isAvailable = true;
}

// methods like

checkOut() {
this.isAvailable = false;
console.log(`${this.title} has been checked out.`);
}

returnItem() {
this.isAvailable = true;
console.log(`${this.title} has been  returnd.`);
}
}

// subclass - childclass inheritence from parent class(libraryItem);

class Book extends LibraryItem {
constructor(title, id, author, genre) {
super(title, id) //calls parent constructor
this.author = author;
this.genre = genre;
}

// method 
displayInfo() {
console.log(`Book: ${this.title} by ${this.author} ${this.genre}`);
}
} 
// Create and test a book object

const book1 = new Book("The Great Gatsby", "B001", "F . scott Fitzgerald", "Fiction");
book1.displayInfo();
book1.checkOut();
book1.returnItem();

// subclass DVD;
class DVD extends LibraryItem {
constructor(title, id, director, duration) {
super(title, id);
this.director = director;
this.duration = duration;
} // methods adds own director and duration and displayInfo; 

displayInfo() {
console.log(`DVD: ${this.title} by ${this.director} (${this.duration})`);
}
}
//create and text a DVD Object
const dvd1 = new DVD("Blue Moon" , "D001" , "Alice" , "2:40min");
dvd1.displayInfo();
dvd1.checkOut();
dvd1.returnItem();

// magazine isuue - subclass (childclass);
class Magazine extends LibraryItem {
constructor(title, id, issueNumber, publisher) {
super(title, id); 
this.issueNumber = issueNumber;
this.publisher = publisher;
}
// methods it's own and from parentClass;
displayInfo() {
console.log(`Magazine: ${this.title} by ${this.publisher} (${this.issueNumber})`);
}
}
// create and test magazine;
const magazine1 = new Magazine("under cover operation", "M001", "450", "CNN");
magazine1.displayInfo();
magazine1.checkOut();
magazine1.returnItem();

