
async function handelError() {
    try{
    let response_from_API = await fetch("https://invalid.url/");
    

    let information = await response_from_API.json();
    console.log(information);

}catch(error){
    console.log("Network Error occured");
    throw error;
    


}

}
function retries (callback,retry = 1){
     return callback().catch(async error=>{
        if(retry > 3){
            throw error;
        }
        let delay_time = 1000*2**(retry-1);
        console.log(`Retrying after ${delay_time/1000}s`)
        await new Promise((resolve)=>{
            setTimeout(resolve,delay_time);
        });
       return retries(callback,retry+1);
     }

     );
}

retries(handelError).then(result=>console.log(result),error=>console.log(error));

