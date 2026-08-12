

  function handelError() {

    let response_from_API =  fetch("https://invalid.url/");
    return response_from_API.catch(error=>{console.log("Network Error Occured");
        throw error;

    });
    
}

function retry(callback,retries=1){
    return callback().catch(async error=>{
       if(retries > 3){
            throw error;
         }
        let delay_time = 1000*2**(retries-1);
        console.log(`Retrying after ${delay_time/1000}s`);
        await new Promise((resolve)=>{setTimeout(resolve,delay_time);});
        return retry(callback,retries+1);
        

    });

}

retry(handelError).then(result=>console.log(result),error=>console.log(error.message));
