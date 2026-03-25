// var fs=require("fs")
// fs.writeFile("demo.txt","Hi i am harshini.",function(err){
//     if (err){
//         console.error("Error occured")
//     }    
//     console.log("File Created!")
// })

// var fs=require("fs")
// fs.unlink("demo.txt",function(err){
//     if (err){
//         console.error("Error occured")
//     }    
//     console.log("File deleted!")
// })

var fs=require("fs")
fs.rename("demo.txt","renamed.txt",function(err){
    if (err){
        console.error("Error occured")
    }    
    console.log("File renamed!")
})