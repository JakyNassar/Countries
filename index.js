// let country=document.getElementById("country-inp")
// let searchButton=document.getElementById("search-btn")

// searchButton.addEventListener("click",()=>{
//   let result=document.getElementById("result");
//   let countryName=country.value;
  
//     let finalUrl=`https://restcountries.com/v3.1/name/${countryName}?fullText=true`;
// console.log(finalUrl);
// fetch(finalUrl).then((response)=> response.json()).then((data)=>{
// //     console.log(data[0]);
// //     console.log(data[0].capital[0])
// //     console.log(data[0].flags[0].svg)
// //     console.log(data[0].name.common)
// //     console.log(data[0].continents[0])
// //     console.log(Object.keys(data[0].currencies)[0])
// //     console.log(data[0].currencies[Object.keys(data[0].currencies)[0]].name);
// // console.log(Object.values(data[0].languages).toString().split(",").join(","))
// result.innerHTML=`
// <div class="wrapper">  

// <img src="${data[0].flags.svg}"class="flag-img">
// <h2> ${data[0].name.common} </h2>
// </div>

// <h4> the capital  : 
// <span> 
// ${data[0].capital} 
// </span>
// </span>
// </h4> 
// <h4>the continent :
// <span> 
// ${data[0].continents[0]} 
// </span>
// </h4>
// <h4> the population:
// <span>
// ${data[0].population}
// </span>
//  </h4>
//  <h4> common languages:
//  <span>
// ${Object.values(data[0].languages).toString().split(",").join(",")}
// </span>
//  </h4>
// `

    
// })
// .catch(()=>{
//   if (countryName.length==0) {
//     result.innerHTML=`
//     <h3> the input field cannot be empty </h3>`
//   }
//     else{
//       result.innerHTML=`<h3>please enter the valid country </h3>`

//     }
    
//   })

// });
let countryInp=document.getElementById("country-inp");
let searchButton=document.getElementById("search-btn");
searchButton.addEventListener("click",()=>{
  let countryName=countryInp.value.toUpperCase();
  let finalUrl=`https://restcountries.com/v3.1/name/${countryName}?fullText=true`;
fetch(finalUrl)
.then((response)=>response.json())
.then((data)=>{
  // console.log(finalUrl)
  // console.log(data[0].name.common)
  // // console.log(data[0].name.nativeName.ara.official)
  // console.log(data[0].currencies.SYP.name)
  // console.log(data[0].region)
  // console.log(data[0].capital[0])
  // console.log(data[0].languages.ara)
  // console.log(data[0].population)
let result=document.getElementById("result");

result.innerHTML=`
<div class="wrapper">
<img src="${data[0].flags.svg}" class="flag-img"/>
<h2>  ${data[0].name.common}  <h2/>
</div>

<div> 
<h4> The Capital:<span>  ${data[0].capital[0]} </span> </h4>
<h4> The continent: <span>${data[0].region}   </span> </h4>
<h4> The population: <span> ${data[0].population}  </span> </h4>
<h4> The currencies:  <span> ${data[0].currencies[Object.keys(data[0].currencies)[0]].name} </span>  </h4>
<h4> The common languages:  <span> ${Object.values(data[0].languages).toString().split(",").join(",")} </span>  </h4>

</div>`

}).catch(()=>{
  if (countryName.length==0) {
    result.innerHTML=`
    <p>   Please enter the country  </p>`
    
  }else{
    result.innerHTML=`
    <p>  Please enter valid country </p>`
  }
})
})

