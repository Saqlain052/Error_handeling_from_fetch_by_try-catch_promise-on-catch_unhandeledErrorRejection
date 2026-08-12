1- try-catch-block

sb say pehlay hum nay async function bnaya errorhandle ka jiss mei hum nay try lga kr await lga kr api fetch krwaya 
then catch mei agar likha k agar fetch na ho to network error occured aajaya krya
phir aik challenge task tha k 1 second baad dubara try kray fetch krnay ki , phir 2 second baad , phir 4 second baad
uss k liay mei nay aik function bnaya jiss mei parameter yei thy k errorhandle function ko as a parameter pass kia , phir attempts ko default = 1 rakha 
phir uss function pr catch lga kr yei kha k attempt jb 3 say zada ho ajaein tb tum nay error daina h
or delaytime ka variable bnaya , time bannay k liay hr attempt pr , delayTime =1000 * 2**(retry-1);
phir iss k baad aik naya promise bnaya jiss mei settimeout lga kr delaytime andar dia , or resolve lga dia
phir recursion call ki function ko k retry(callback,retries+1);

2- Catch-on-promise

sb say pehlay hum nay fetch() ko call kia kyuu k yei Promise return krta h.
phir hum nay uss Promise ko response_from_API variable mei store kia.
phir hum nay uss Promise pr .catch() lgaya taake agar Promise reject ho jaye to error ko handle kia ja sakay.
catch mei hum nay "Network error occured" print krwaya.
phir aik challenge task tha k 1 second baad dubara try kray fetch krnay ki , phir 2 second baad , phir 4 second baad
uss k liay mei nay aik function bnaya jiss mei parameter yei thy k errorhandle function ko as a parameter pass kia , phir attempts ko default = 1 rakha 
phir uss function pr catch lga kr yei kha k attempt jb 3 say zada ho ajaein tb tum nay error daina h
or delaytime ka variable bnaya , time bannay k liay hr attempt pr , delayTime =1000 * 2**(retry-1);
phir iss k baad aik naya promise bnaya jiss mei settimeout lga kr delaytime andar dia , or resolve lga dia
phir recursion call ki function ko k retry(callback,retries+1

3- global Unhandeled Rejection

sb say pehlay hum nay aik async function bnaya jiss mei await lga kr API fetch krwai.
phir hum nay process.on() use kia or uss mei "unhandledRejection" event lgaya taake agar koi Promise reject ho jaye or uss rejection ko kahin b catch na kia gaya ho to global level pr uss error ko handle kia ja sakay.
phir error ko parameter mei lia or uss mei "Network error occured" print krwaya.
phir hum nay apna async function call kia.
agar uss function ki Promise reject ho jaye or uss rejection ko koi local catch handle na kar raha ho to unhandledRejection wala global handler uss error ko receive kr leta h.

