
async function handelError(){
    await fetch("https://invalid.url/");
}

process.on("unhandledRejection", error=>{
    console.log("Network error occured");
    
});



