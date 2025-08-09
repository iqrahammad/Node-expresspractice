let firstname = "john";
let lastname = "";
//.then method to get data from a promise
let fullname = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        // lastname = "doe";
        resolve("doe");
    },3000);
});
// }).then(()=>{
//     console.log(firstname+" "+lastname);
// }).then(()=>{
//     console.log("This is the end of the promise chain.");
// })
const getFullName =async()=>{
    let data =await fullname;
    console.log(firstname + " " + data);
}
getFullName();