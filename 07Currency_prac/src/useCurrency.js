import { useState,useEffect } from "react"

function useCurrency(currency){
    let ignore=false
    const [data,setData]=useState([])
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then(res=>res.json()).then(res=>{if(!ignore) setData(res[currency])}).catch((err)=>console.log("fuck this error "+err)
        )
        return ()=>{ignore=true}
    },[currency])
    return data
}
export default useCurrency