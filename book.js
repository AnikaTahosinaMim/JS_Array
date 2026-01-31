const books = ['bangla','english','javascript','python'];
console.log(books.includes('javascript')); 
const menu = ['home','about','contact','blog'];
if (menu.includes('home')){
    console.log('home is present in the menu');
}
else{
    console.log("not");
}
if (menu.includes("name")){
    console.log("name is present");
}
else{
    console.log("name is not present");
}